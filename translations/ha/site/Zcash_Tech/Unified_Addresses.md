# Adireshoshin Haɗaka [Unified Addresses]

> Adireshin karbar kudi guda ɗaya da ke ɗauke da hanyoyi da dama na biyan kuɗi gare ku. wallet ɗinku da na mai aikawa suna zaɓar mafi dacewa ta atomatik.

## Taƙaitaccen bayani

- Adireshin Haɗaka (UA) yana haɗa masu karɓa da dama, kamar na Mai kariya ta sirri [shielded] da na bayyane ga jama'a [transparent], cikin jerin rubutu guda ɗaya.
- wallet ɗin mai aikawa yana zaɓar mafi sirrin mai karɓa da yake goyon baya. Tsarin fifiko shi ne Orchard, sannan Sapling, sannan na bayyane ga jama'a.
- Dole ne UA ya ƙunshi aƙalla mai karɓa guda ɗaya na Mai kariya ta sirri (ZIP 316, bita ta 0).
- UAs na Mainnet suna farawa da `u1`. Wata daftarin bita ta ZIP za ta canza wannan, don haka ku duba ZIP idan kuna dogaro da prefixes.

## Dalilin samuwarsa

Kafin UAs, mutane sai sun zaɓi tsakanin adireshoshin bayyane ga jama'a, Sapling da Orchard, kuma masu aikawa sai sun san pool ɗin da wanda za a aika wa yake amfani da shi. UA yana kawar da wannan zaɓin: kuna raba adireshi guda ɗaya, kuma ana iya ƙara sabbin nau'ikan masu karɓa daga baya ba tare da bayar da sabon tsarin adireshi ba.

## Matsayin ZIP 316

| Bita | Matsayi | Prefix ɗin adireshin Mainnet |
|---|---|---|
| Bita ta 0 | Aiki | `u1` (HRP `u`) |
| Bita ta 1 | An janye | Ba a amfani da shi |
| Bita ta 2 | Daftari | `zu` don waɗanda Mai kariya ta sirri kawai, `tu` don adireshoshin da ke da mai karɓa na bayyane ga jama'a |

Ba a amince da Bita ta 2 ba. A cikin daftarin, adireshin `zu` ba zai iya ƙunsar masu karɓa na bayyane ga jama'a ba, wanda ke ba mutane damar gane ta kallo ko adireshi zai iya fallasa bayanai a kan blockchain. Haka kuma, yana canza prefixes na viewing key zuwa `uvf` da `uvi`. Har sai an amince da ita, duk abin da ke ƙasa yana bayanin bita ta 0.

## Game da Ironwood fa?

ZIP 316 ba ya bayyana wani mai karɓa na Ironwood dabam. Bisa ga jagorar [ZODL kan Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), kuɗaɗenku na Mai kariya ta sirri da suke yanzu za su kasance a cikin Orchard har sai kun motsa su, ba tare da wani canji ga adireshoshinku ba. Duba [Ironwood](/zcash-tech/ironwood).

## Ga masu habbaka manhaja: yadda aka tsara UA
*Wannan jagorar koyo ce, ba manhajar decoder da aka shirya amfani da ita ko ɗakin karatu na biyan kuɗi da za a kwafa a liƙa ba. Tana bayyana tsarin Adireshin Haɗaka domin ku fahimci abin da ɗakunan karatu da ake kula da su suke yi a bayan fage. Ga duk wani abu da ke sarrafa kuɗaɗen gaske, ku bi ƙa'idar [ZIP-316](https://zips.z.cash/zip-0316) da aiwatarwar hukuma da aka haɗa a ƙasa.*

### Babban hoto

Adireshin Haɗaka (UA) jerin rubutun adireshi guda ɗaya ne da ke ɗauke da mai karɓa ɗaya ko fiye: **Bayyane ga jama'a**, **Sapling** ko **Orchard**. wallet ɗin mai biya yana zaɓar mafi dacewa daga cikin waɗanda yake goyon baya.

Ku ɗauki UA a matsayin ambulaf ɗin da aka rufe wanda ke ɗauke da katuna masu lakabi da dama. Kowane kati yana wakiltar wata hanya dabam ta samun ku. Domin bincika adireshi, manhaja dole ne ta:

1. **Buɗe ambulaf ɗin:** Ta decode jerin rubutun.
2. **Warware gaurayawar abin da ke ciki:** Ta juya rikice-rikicen kariya (**F4Jumble**).
3. **Karanta kowane kati:** Ta fitar da kowane mai karɓa dabam.
4. **Aiwatar da ƙa'idojin protocol:** Ta yi watsi da shigarwar ko ta ƙi su bisa ga zangon typecode ɗinsu.

---

### Dalilin da ya sa “decode Bech32m kawai” bai isa ba

UA yana amfani da tsarin rubutun Bech32m, amma decode Bech32m shi kaɗai ba ya bayyana masu karɓar da za a iya amfani da su.

ZIP-316 yana rikitar da bayanan da gangan ta amfani da **F4Jumble** kafin encoding. ZIP ya bayyana manufofi biyu na F4Jumble: juriya ta kusa da ta second-preimage da kuma rashin yiwuwar sauya bayanai ba tare da an gano ba. A aikace, wannan yana sa ya zama da wahala a sauya wani ɓangare na adireshi alhali prefix da suffix suna kama da ingantattu.

> **Muhimmin ƙa'ida:** Kariyar sauya bayanai ba tare da an gano ba tana aiki ne kawai idan manhajarku ta gudanar da cikakken tsarin decoding da tantancewa. Yin decoding na wani ɓangare yana cire kariya alhali yana barin duk haɗarin.

---

### Tsarin decoding, mataki-mataki

### Mataki na 1: Decode Bech32m kuma duba network
- **Sashen da mutum zai iya karantawa (HRP):** `u` yana nuna mainnet; `utest` yana nuna testnet. *(UAs na Mainnet suna farawa da `u1`, inda `1` yake zama mai raba Bech32. Wannan ita ce bita ta 0 ta ZIP; daftarin bita ta 2 yana amfani da prefixes dabam.)*
- **Iyakar tsawo:** Bech32m na yau da kullum yana tilasta iyakar haruffa 90. UAs yawanci sun fi wannan iyaka tsawo, don haka dole ne a kashe binciken tsawon da decoder na yau da kullum yake yi.
- Ku mayar da kalmomin Bech32m masu bit 5 zuwa bytes na yau da kullum masu bit 8.

### Mataki na 2: Juya F4Jumble
F4Jumble cibiyar sadarwa ce ta Feistel mai zagaye 4 da aka gina bisa BLAKE2b:
- **Tsawon rabin hagu:** `min(64, floor(length / 2))` bytes. Iyakar bytes 64 ta yi daidai da matsakaicin girman fitarwa na BLAKE2b. Rabin dama yana ɗauke da sauran bayanan.
- **Ayyukan hash:** Yana musanya G da H ta amfani da alamomin keɓancewa da aka kayyade (`UA_F4Jumble_G` da `UA_F4Jumble_H`).
- **Tsarin zagaye:** Encoding na gaba yana gudanar da G(0) → H(0) → G(1) → H(1). Juyawa (warware rikice-rikicen) yana gudanar da H(1) → G(1) → H(0) → G(0).
- **Duba iyaka:** Ku ƙi bayanan da ba su cikin iyakokin girman bayanan ZIP-316.

### Mataki na 3: Cire padding kuma tantance HRP
Kafin rikita bayanan, encoder yana ƙara bytes 16 masu ɗauke da HRP, tare da cike sauran wuraren da sifili.
- Ku cire bytes 16 na ƙarshe bayan warware rikice-rikicen.
- Ku tabbatar HRP ɗin da ke ciki ya yi daidai da network ɗin da ake tsammani (`u` ko `utest`). Wannan yana hana karɓar adireshoshin testnet a mainnet bisa kuskure.

### Mataki na 4: Fitar da masu karɓa
Sauran bayanan sun ƙunshi shigarwar `(typecode, length, content)`, inda ake adana typecode da tsawo a matsayin integers masu girman compact-size (byte guda ɗaya ga ƙananan ƙimomi). Sanannun typecodes na masu karɓa:

| Typecode | Nau'in mai karɓa       | Tsawon abin da ke ciki |
| :------- | :------------------ | :------------- |
| `0x00`   | Bayyane ga jama'a (P2PKH) | bytes 20       |
| `0x01`   | Bayyane ga jama'a (P2SH)  | bytes 20       |
| `0x02`   | Sapling             | bytes 43       |
| `0x03`   | Orchard             | bytes 43       |

Bayan waɗannan, ZIP-316 ya keɓe wasu zanguna biyu domin dacewa da abubuwan da za a ƙara nan gaba:

- **`0xC0`–`0xDF` (metadata da ba dole ba ne a fahimta):** masu amfani dole ne su yi watsi da abubuwan metadata da ba su gane ba a wannan zangon.
- **`0xE0` da `0xE1` (metadata na ƙarewar wa'adi da aka ware wanda dole ne a fahimta):** rajistar ZIP-316 ta yanzu ta ware waɗannan ga tsayin tubalin bayanai da lokacin ƙarewar adireshi. Dole ne masu amfani su fahimci waɗannan abubuwa ko su ƙi adireshin.
- **`0xE2`–`0xFC` (metadata da ba a ware ba wanda dole ne a fahimta):** masu amfani dole ne su ƙi adireshin idan sun ci karo da wani abu da ba su gane ba a wannan zangon.

Ga nau'ikan masu karɓa da aka sani, ku tabbatar tsawon da aka encode ya yi daidai da tsawon abin da ke ciki da aka kayyade wa nau'in. Ga abubuwan metadata, ku yi amfani da tsawon compact-size ɗin da aka encode domin tantance tsawon abin da ke ciki. Ku ƙi shigarwar da aka yanke ko duk wani byte da ya rage a ƙarshe.

**Tsarin fifikon masu karɓa.** Da zarar an samu nasarar nazarin adireshi, wallet ko kayan aikin biyan kuɗi ya kamata su zaɓi mafi dacewa bisa wannan tsari: Orchard, sannan Sapling, sannan na bayyane ga jama'a.

---

### Ƙa'idojin wajibi na ƙin ZIP-316

**Nasarar decoding ba ta sa adireshi ya zama ingantacce ba.** wallet na hukuma na Zcash suna ƙin adireshoshin da suka saɓa wa waɗannan ƙa'idoji sosai. Kayan aikin yanar gizo ma dole ne su ƙi su domin hana gazawar biyan kuɗi:

- **Rashin masu karɓa na Mai kariya ta sirri:** Adireshin **dole ne** ya ƙunshi aƙalla mai karɓa ɗaya na Sapling ko Orchard. UA mai masu karɓa na bayyane ga jama'a kawai ba ingantacce ba ne bisa ZIP-316.
- **Maimaita typecodes:** Kowane nau'in mai karɓa zai iya bayyana sau ɗaya kawai.
- **Typecodes marasa tsari:** Dole ne masu karɓa su bayyana a tsari mai ƙaruwa sosai bisa typecode.
- **Masu karɓa na bayyane ga jama'a masu cin karo da juna:** UA na iya ɗauke da P2PKH ko P2SH, amma **ba duka biyun ba**.
- **Shigarwa ko padding marasa inganci:** Prefixes na network da ba su dace ba, bayanan da aka yanke, ko tsawon da bai yi daidai ba dole ne su jawo ƙin nan take.
- **Typecodes da ba a gane ba:** Masu amfani dole ne su yi watsi da abubuwan da ba a gane ba, sai dai abubuwan da ke cikin zangon metadata da dole ne a fahimta (`0xE0`–`0xFC`), waɗanda dole ne su ƙi idan ba a gane su ba. A rajistar yanzu, an ware `0xE0` da `0xE1` ga nau'ikan ƙarewar wa'adi, yayin da ba a ware `0xE2`–`0xFC` ba. Ban da haka, ku ƙi duk wani adireshi da bai cika ƙa'idojin inganci na wajibi da ke sama ba, ciki har da sharadin samun mai karɓa na Sapling ko Orchard.

---

### Kyawawan dabaru ga masu habbaka manhaja

- **Ku kwatanta masu karɓa da aka tantance, ba jerin rubutun asali ba.** Ku fara decode adireshoshi kafin ku duba daidaito.
- **Ku yi amfani da ɗakunan karatu da ake kula da su ga duk abin da ke sarrafa kuɗi.** Ku compile crates na hukuma na Rust (kamar `zcash_address`) zuwa WebAssembly maimakon tura decoders na JavaScript na musamman.
- **Ku yi taka-tsantsan da parsers da kuka rubuta da hannu.** Idan kun rubuta ɗaya domin koyo, ku ɗauke shi a matsayin aikin nazari kuma ku gwada shi da official vectors da ke ƙasa kafin ku amince masa da komai.

---

### Ƙa'idojin hukuma da aiwatarwar tunani

- **[ZIP-316: Adireshoshin Haɗaka da Viewing Keys](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Official test vectors:**
  - [F4Jumble test vectors](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Unified Address test vectors](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Tambayoyin da ake yawan yi

<FaqItem q="Shin ina bukatar sabon adireshi bayan Ironwood?">

A'a. ZODL ya bayyana cewa adireshoshin da ake da su ba sa canzawa.

</FaqItem>

<FaqItem q="Shin UA zai iya ƙunsar mai karɓa na bayyane ga jama'a kawai?">

Ba bisa bita ta 0 ba. Dole ne ya ƙunshi aƙalla mai karɓa ɗaya na Sapling ko Orchard, kuma UA mai masu karɓa na bayyane ga jama'a kawai ba ingantacce ba ne.

</FaqItem>

<FaqItem q="Shin adireshina na u1 zai daina aiki idan aka amince da bita ta 2?">

ZIP bai faɗi hakan ba. Bita ta 2 daftari ce, don haka babu abin da ya canza tukuna. Ku bi ZIP da bayanan sakin wallet ɗinku.

</FaqItem>

<FaqItem q="Zan iya decode UA da decoder na Bech32m na yau da kullum?">

A'a. Ana rikita bayanan da F4Jumble kafin encoding, don haka kuna bukatar cikakken tsarin ZIP 316. Ku yi amfani da ɗakin karatu da ake kula da shi ga duk abin da ke sarrafa kuɗi.

</FaqItem>

---

## Ƙamus

| Kalma | Ma'ana |
| :----------------------- | :-------------------------------------------------------------------- |
| **Adireshin Haɗaka (UA)** | Jerin rubutun adireshi guda ɗaya da ke haɗa pools na masu karɓa da dama. |
| **Mai karɓa** | Takamaiman nau'in wurin da ake aika biyan kuɗi (bayyane ga jama'a, Sapling, ko Orchard). |
| **Bech32m** | Tsarin encode rubutu da ake amfani da shi ga jerin rubutun UA. |
| **HRP** | Sashen da mutum zai iya karantawa ko prefix na network (`u` ko `utest`). |
| **F4Jumble** | Algorithm na ɓoye bayani da za a iya juyawa wanda ke tabbatar da ingancin adireshi. |
| **Typecode** | Lamba a kowace shigarwa da ke bayyana nau'in mai karɓa a cikin bayanan. |
| **Sauyawa ba tare da an gano ba** | Sauya bytes na adireshi ba tare da izini kuma ba tare da an gano ba. |

Duba kuma: [Viewing Keys](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Abin da mai binciken tubalin bayanai zai iya gani a kan Zcash](/zcash-tech/what-a-block-explorer-can-see)
