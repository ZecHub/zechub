# Zero to Zero Knowledge: Mu'amalar Kudi na Bayyane ga Jama'a da Masu Kariya ta Sirri da Adireshoshin Haɗe-haɗe

**Jerin:** Zero to Zero Knowledge

Idan kuna koyon Zcash a karon farko, za ku ga cewa akwai nau'ikan mu'amalar kudi 2: **Na Bayyane ga Jama'a** da **Masu Kariya ta Sirri**.  

A yau za mu koyi game da su kuma mu duba ɗaya daga cikin sabbin fasaloli a cikin tsarin Zcash, wato **Adireshoshin Haɗe-haɗe**.

---

## Mu'amalar Kudi ta Bayyane ga Jama'a da Mai Kariya ta Sirri

- **Mu'amalar Kudi ta Bayyane ga Jama'a** tana amfani da **adireshoshin t** (waɗanda aka ɓoye da Base58). Ana iya ganin komai a bainar jama'a, kamar yadda yake a Bitcoin.  
- **Mu'amalar Kudi Mai Kariya ta Sirri** tana amfani da adireshoshin da aka ɓoye don rukunin **Sapling** ko **Orchard**. Waɗannan suna ɓoye mai aikawa, mai karɓa, da adadi ta amfani da proof na zero-knowledge.

**Mu'amalar Kudi Mai Kariya ta Sirri** na nufin kowace mu'amalar kudi mai adireshoshin da aka ɓoye don rukunin Sapling/Orchard.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

An tsara **Adireshoshin Haɗe-haɗe (UAs)** domin **haɗa** mu'amalar kudi masu kariya ta sirri ko na bayyane ga jama'a a adireshi guda.

---

## Nau'ikan Adireshi a Zcash

Akwai nau'ikan adireshi 3 da ake amfani da su:

1. **(T) Na Bayyane ga Jama'a** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Adireshin Haɗe-haɗe** – Bech32m  

Yawan haruffa (don haka girman lambar QR) yana ƙaruwa da kowane nau'i.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Yadda Adireshoshin Haɗe-haɗe ke Aiki

Ana ɓoye adireshoshi da maɓallai a matsayin jerin bytes (**Raw Encoding**).  
**Receiver Encoding** yana ƙunshe da duk bayanan da ake buƙata don aika kadara ta amfani da wata takamaiman yarjejeniya.

Raw encoding na Adireshin Haɗe-haɗe haɗaɗɗen encoding ne (typecode, length, addr) na masu karɓa:

- UA: `0x03`  
- Sapling: `0x02`  
- Na Bayyane ga Jama'a: `0x01`  

**Muhimmi**: Dole ne kowane UA ya ƙunshi **aƙalla adireshin biyan kuɗi guda ɗaya mai kariya ta sirri**. (Ba a ƙara tallafa wa adireshoshin Sprout bayan sabuntawar Canopy.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Cikakken bayani: **[ZIP-316: Adireshoshin Haɗe-haɗe](https://zips.z.cash/zip-0316)**

---

## Fa'idodin Adireshoshin Haɗe-haɗe

- **Mafi sauƙi ga dandalan cinikin kudaden dijital** - Yanzu za su iya tallafa wa ajiyewa da cire kuɗi masu kariya ta sirri cikin aminci.  
- **Shirye don nan gaba** - Za a iya ƙara sabbin rukunin masu kariya ta sirri ba tare da lalata wallet ba.  
- **Kariya ta Sirri Ta Tsohuwa** - Kowane UA yana ƙunshe da aƙalla adireshi guda ɗaya mai kariya ta sirri, don haka ana samun sirrin kudi koyaushe.

Wannan babban sauyi ne da tuni yake taimaka wa ƙarin ZEC shiga pool mai kariya ta sirri.

---

## Mu'amalar Kudi da Ayyukan Orchard

Orchard ya gabatar da sabon ra'ayi mai suna **Actions**:

- Suna rage yaɗuwar metadata ta amfani da **anchor guda ɗaya** ga duk Actions a cikin mu'amalar kudi.  
- Suna haɗa filayen Spend + Output na (V4) zuwa commitment na ƙima guda ɗaya.  
- Wannan yana ba da damar inganta saurin tsarin proof na Halo2.

Daira ya bayyana matsayoyin Anchor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Daidaita Ƙima da Sirrin Kudi

A wasu lokuta (misali, mu'amalar kudi tsakanin pool), mai kallo daga waje na iya ganin adadi. Duk da haka, `valueBalanceSapling` da `valueBalanceOrchard` suna amfani da **commitments masu tsarin lissafi na homomorphic** don tabbatar da jimillar ZEC a rukunin masu kariya ta sirri da kuma hana jabun kuɗi.

Kara karantawa: [ZIP 209: Hana Ma'aunin Ƙimar Chain da Ya Wuce Iyaka a Pool](https://zips.z.cash/zip-0209)

---

## Duba Abin da Mu'amalar Kudi ke Bayyanawa

Lokacin da aka rubuta wannan zaren, tawagar ECC ta wancan lokacin (yanzu ZODL, wato Zcash Open Development Lab, wanda wallet ɗinsa na Zashi yanzu yake Zodl) ta shirya sabbin hanyoyin RPC na `zcashd` da za su ba masu amfani damar duba mu'amalar kudi da ake shirin yi, sannan su amince ko su ƙi ta bisa ga halayen sirrin kudi. A aikace, `zcashd` ya samu hujjar `privacyPolicy` a kan [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), wadda ke ƙin duk wani aika kuɗi da zai bayyana fiye da abin da ƙa'idar ta yarda da shi (tsohowar ƙimar ita ce `FullPrivacy`). `zcashd` da kansa ya kai [ƙarshen rayuwarsa](https://zcash.github.io/zcash/user/end-of-life.html) a ranar 18 ga Yuli 2026, kuma ba ya aiki.

Wallet ɗin da ya maye gurbinsa, [Zallet](https://github.com/zcash/zallet) (wanda yake matakin beta), yana riƙe da ƙimomin ƙa'idar iri ɗaya. Bayanin [RPC](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) ɗinsa kuma ya bayyana `pczt_create`, wanda ke gina mu'amalar kudi kuma ya bayar da rahoton mafi ƙarancin ƙa'idar sirrin kudi da take buƙata, da kuma `pczt_sign`, wanda ke sa hannu ne kawai bayan mai kira ya tabbatar da amincewarsa da wannan ƙa'ida. Tare, waɗannan suna ba da damar duba mu'amalar kudi sannan a amince da ita, kamar yadda zaren ya bayyana.

---

## Shawara

Da farko, wannan zaren ya nuna **YWallet** don duba shirin mu'amalar kudi kafin ku danna aika. YWallet ba a ƙara kula da shi, kuma ba za a sabunta shi don Ironwood ba, don haka ba zai iya bin chain ba. Maimakon haka, ku zaɓi wallet da ake kula da shi daga shafin [Wallets](https://zechub.wiki/wallets), kuma ku fi son wanda ke sanar da ku abin da mu'amalar kudi za ta bayyana kafin a aika ta.

Kyakkyawan bayani game da sirrin mu'amalar kudi: https://medium.com/@hanh.huynh/

---

**Zaren Asali na ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*An tattara wannan shafi daga asalin zaren Zero to Zero Knowledge don wiki na ZecHub.*
