<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# FROST da Tsarewar ZEC masu kariya ta sirri

FROST Batun tsarewa bisa ƙa'ida (threshold custody) yana yawan fitowa a tattaunawar Zcash, amma ba a koyaushe ake bayanin ma'anarsa da kalmomi masu sauƙi ba. Wannan shafi yana bayani kan abin da yake nufi, lokacin da kuke buƙatarsa da gaske, fa'idodi da illolinsa, da kuma kayan aikin da ke tallafa masa a yau. Don fahimtar ilimin sirrin bayan fasahar, duba shafin fasaha na [FROST](/zcash-tech/frost).

## Yaushe ya kamata ku yi amfani da tsarewa bisa ƙa'ida?

Tsarewa bisa ƙa'ida ta dace idan **rasa maɓalli ɗaya ko mutum ɗaya bai kamata ya zama sanadin rasa kuɗi ba**.

| Yanayi | Dalilin da ya sa tsarewa bisa ƙa'ida ke taimakawa |
|-----------|----------------------------|
| **Taskar DAO ko ta ƙungiya** | Babu wani mai gudanarwa guda da zai iya kwashe kuɗi shi kaɗai; ana buƙatar yarjejeniya |
| **Dandali na cinikin kudaden dijital ko mai kula da kadarori** | Ana rarraba haɗarin maɓalli tsakanin yankunan tsaro ko ma'aikata |
| **Adana kuɗi a wajen intanet don amfanin kai (tare da 'yan uwa da aka amince da su)** | 2 cikin 3 tsakanin ku da 'yan uwa biyu — idan kun mutu ko kuka rasa damar shiga, kuɗin ba zai ɓace ba |
| **Escrow** | Mai saye, mai sayarwa, da mai sasantawa kowannensu yana riƙe da kaso; ana saki kuɗin idan biyu sun amince |
| **Bayar da tallafin kudi mai daraja sosai** | Irin na ZCG: ana buƙatar masu sanya hannu masu zaman kansu da yawa kafin a biya kuɗin |
| **Gudanar da maɓallan mai habbaka manhaja** | Hana barazanar cikin gida — babu wani injiniya guda da zai iya kwashe kuɗin wata yarjejeniya |

Wataƙila **ba** kwa buƙatar tsarewa bisa ƙa'ida idan wallet ɗin ku ne kaɗai kuke sarrafawa, kuɗin ba su da yawa, ko kuma ƙarin wahalar daidaita ayyuka ta fi raguwar haɗarin amfani.

## Mene ne FROST a sauƙaƙe?

Ku yi tunanin abokan kasuwanci uku, kowannensu yana riƙe da wani ɓangare na maɓalli. Don kashe kuɗi daga wallet ɗin da suke tarayya, dole ne biyu daga cikin ukun su amince kuma su sanya hannu tare. Mu'amalar kudin da ta samo asali tana kama da aika kuɗi na yau da kullum da mutum ɗaya ya yi — babu mai kallo da zai iya gane daga sarkar tubalan cewa mutane da yawa ne suka shiga ciki.

FROST (**Sa Hannun Dijital Bisa Ƙa'ida Mai Inganta Zagaye da Sassauci** [Flexible Round-Optimized Schnorr Threshold Signatures]) ita ce yarjejeniyar ilimin sirri da ke ba da damar yin hakan ga Zcash masu kariya ta sirri. Chelsea Komlo (Jami'ar Waterloo / Zcash Foundation) da Ian Goldberg ne suka ƙirƙire ta.

Muhimman siffofinta:

- **Bisa ƙa'ida**: Masu sanya hannu t cikin n ne kawai ake buƙatar su shiga (misali, 2 cikin 3, 3 cikin 5)
- **Mai kariya ta sirri**: Tana aiki a cikin pool ɗin sirrin kudi na Orchard — adadin kuɗi, mai aikawa, da mai karɓa duk suna kasancewa a ɓoye
- **Ba a iya bambancewa**: Tabbacin dijital na ƙarshe yana kama da na kowace mu'amalar kudi mai kariya ta sirri ta Zcash
- **Ba a ba wa wani riƙon kuɗi ba**: Babu wani ɓangare da ke riƙe da cikakken maɓalli — har da mai tsara aikin

## Yadda ta bambanta da sa hannu da yawa na bayyane ga jama'a

Zcash ta daɗe tana tallafa wa sa hannu da yawa na bayyane ga jama'a — ana buƙatar maɓallai da yawa don kashe kuɗi daga adireshin t. Amma sa hannu da yawa na bayyane ga jama'a yana da babban illa ga sirrin kudi: **tsarin sa hannun da yawa, duk maɓallan jama'a, da duk masu sanya hannu suna bayyane a kan blockchain**.

FROST tana magance wannan ta hanyar aiki a cikin pool mai kariya ta sirri:

<div className="hidden md:block">

| | Sa hannu da yawa na bayyane ga jama'a | FROST bisa ƙa'ida (mai kariya ta sirri) |
|--|---------------------|--------------------------|
| Pool | Bayyane ga jama'a (na jama'a) | Orchard (mai kariya ta sirri) |
| Masu sanya hannu suna bayyane a kan blockchain | Eh — ana fallasa duk maɓallan jama'a | A'a — ba a iya bambancewa da kashe kuɗi na mai sanya hannu guda |
| Adadin kuɗi yana bayyane | Eh | A'a |
| Abin da ake buƙata don daidaita aiki | Rubutun a kan blockchain | Zagayen sadarwa a wajen blockchain |
| Sirrin kudi | Babu | Cikakken sirrin kudi mai kariya ta sirri |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Sa hannu da yawa na bayyane ga jama'a: Bayyane ga jama'a (na jama'a)

FROST bisa ƙa'ida (mai kariya ta sirri): Orchard (mai kariya ta sirri)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Masu sanya hannu suna bayyane a kan blockchain**

Sa hannu da yawa na bayyane ga jama'a: Eh — ana fallasa duk maɓallan jama'a

FROST bisa ƙa'ida (mai kariya ta sirri): A'a — ba a iya bambancewa da kashe kuɗi na mai sanya hannu guda

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Adadin kuɗi yana bayyane**

Sa hannu da yawa na bayyane ga jama'a: Eh

FROST bisa ƙa'ida (mai kariya ta sirri): A'a

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Abin da ake buƙata don daidaita aiki**

Sa hannu da yawa na bayyane ga jama'a: Rubutun a kan blockchain

FROST bisa ƙa'ida (mai kariya ta sirri): Zagayen sadarwa a wajen blockchain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sirrin kudi**

Sa hannu da yawa na bayyane ga jama'a: Babu

FROST bisa ƙa'ida (mai kariya ta sirri): Cikakken sirrin kudi mai kariya ta sirri

</div>

</div>

## Yadda zaman sanya hannu ke gudana

1. **Saita (sau ɗaya):** Duk mahalarta n suna gudanar da bikin samar da maɓalli a rarrabe (DKG). Kowannensu yana samun gutsuren maɓalli na sirri; ana samar da maɓalli ɗaya na jama'a da aka haɗa. Babu wani ɓangare da ya san cikakken maɓalli na sirri.

2. **Daidaita masu sanya hannu:** Idan ana buƙatar kashe kuɗi, mai tsara aikin (wanda zai iya zama ɗaya daga cikin masu sanya hannu) yana tattara commitment daga mahalarta t da ke son sanya hannu.

3. **Zagaye na 1:** Kowane mai sanya hannu da ke shiga yana ƙirƙirar nonce, sannan ya watsa commitment (na jama'a ne, ba ya ƙunsar bayanai masu muhimmanci).

4. **Zagaye na 2:** Kowane mai sanya hannu da ke shiga yana ƙirƙirar nasa sa hannu na ɓangare ta amfani da gutsuren maɓallinsa na sirri, sannan ya watsa shi.

5. **Haɗawa:** Mai tsara aikin yana haɗa sa hannun ɓangare t ya zama sa hannun Schnorr guda na ƙarshe — wanda ba a iya bambancewa a kan blockchain da sa hannun mutum guda.

6. **Watsawa:** Ana watsa mu'amalar kudin zuwa cibiyar sadarwar Zcash kamar yadda aka saba.

Idan wani mai sanya hannu ya aika sa hannun ɓangare mara kyau, yarjejeniyar tana gano shi kuma ta katse aikin (ba za a saka shi cikin zaman gaba ba). Ana daidaita aikin a wajen blockchain — blockchain ɗin yana ganin mu'amalar kudin ta ƙarshe kawai.

## Zaɓar ƙa'idar adadi

| Tsari | Juriyar matsala | Haɗari |
|-------|-----------|------|
| 1 cikin 1 | Babu juriya — akwai wuri guda da matsala za ta iya farawa | Rasa maɓalli = asara ta dindindin |
| 2 cikin 2 | Dole ne masu sanya hannu duka su kasance — babu juriya ga matsala | Rashin samuwar ɗaya = kuɗi sun daskare |
| 2 cikin 3 | Ana iya rasa gutsure guda ko kuma ya kasa samuwa | Tsaron ya fi na 3 cikin 5 rauni |
| 3 cikin 5 | Ana iya rasa gutsure biyu; tsaro mai ƙarfi | Ƙarin wahalar daidaita aiki |
| 3 cikin 7 | Matsayin cibiyoyi; yana jure rashin samuwar biyu | Babban kuɗin daidaita aiki |

Tsarin farawa mai amfani ga yawancin ƙungiyoyi: **2 cikin 3** (mai juriya, ƙaramin buƙatar daidaita aiki) ko **3 cikin 5** (na cibiyoyi, tsaro mafi girma).

## Fa'idodi da iyakoki

- **Ƙarin wahalar daidaita aiki.** Dole ne masu sanya hannu su kasance a kan layi lokaci guda (ko kusan haka) don kammala zagayen sanya hannu. Idan masu sanya hannu t ɗinku suna wurare daban-daban na agogo ko kuma hanyoyin haɗinsu ba su da aminci, kashe kuɗi zai buƙaci daidaitawa fiye da wallet na mutum ɗaya.
- **Ba za a iya sanya hannu ba idan babu isassun masu amincewa.** Idan isassun masu riƙe da maɓalli ba sa samuwa (saboda rashin lafiya, tafiya, ko rashin amsawa), ba za a iya kashe kuɗi na ɗan lokaci ba. Ku zaɓi ƙa'idar adadi da yawan gutsure a hankali — 2 cikin 3 ya fi 2 cikin 2 juriya.
- **Bikin samar da maɓalli.** Saita FROST yana buƙatar bikin samar da maɓalli a rarrabe (DKG), inda duk mahalarta n suke kan layi tare. Ana yin wannan sau ɗaya ne kawai, amma dole ne a yi shi a hankali — idan an kutsa cikin na'urorin mahalarta yayin DKG, tsaro zai raunana.
- **Kayan aikin suna ci gaba da ingantsewa.** FROST na Zcash masu kariya ta sirri sababbi ne sosai. FROST ƙa'ida ce da aka wallafa ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Yuni 2024), amma haɗin wallet yana da iyaka. Ku yi tsammanin wasu matsaloli idan aka kwatanta da wallet na yau da kullum mai maɓalli guda.
- **Wahalar dawo da damar shiga.** Rasa gutsure ba ƙarshen duniya ba ne (shi ne ma dalilin amfani da ƙa'idar adadi), amma dole ne a tsara hanyoyin dawowa a rubuce tun da wuri. Wa zai riƙe madadin? Me zai faru idan gutsure biyu suka ɓace lokaci guda?

## Wa ke amfani da FROST?

<div className="hidden md:block">

| Aiki | Menene shi | Amfaninsa |
| --- | --- | --- |
| **[ZF FROST dakunan karatu](https://frost.zfnd.org)** | Aiwatarwar Rust ta [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) da Zcash Foundation ke kula da su, kuma an rubuta bayanansu a cikin Littafin ZF FROST. | Aiwatarwa ta misali don ginawa da gwadawa |
| **[Zkool](https://hhanh00.github.io/zkool2)** | Asusun masu kariya ta sirri mai sa hannu da yawa da aka gina a kan FROST, tare da samar da maɓalli a rarrabe kuma babu mai tsara aiki na tsakiya. Shi ne magajin Ywallet da ake kula da shi. Duba jagorar sa hannu da yawa ta [Zkool](/guides/zkool-multisig). | Gwada sa hannu da yawa da wallet a aikace |
| **[Ywallet FROST gwaji](/guides/ywallet-frost-demo)** | Haɗin FROST na farko. Ba a ƙara kula da Ywallet kuma ba za a sabunta shi don Ironwood ba. | Karatun bayan fage kawai |
| **Coinbase (a wajen Zcash)** | Aiwatarwa ta FROST da ake amfani da ita a aikace a tsarin sanya hannu bisa ƙa'ida na su, don Bitcoin, inda aka cire matakin share fage kuma duk mahalarta ke raba aikin mai haɗawa. | Shaida ce cewa tsarin yana aiki a babban matakin samarwa |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST dakunan karatu](https://frost.zfnd.org)**

Aiwatarwar Rust ta [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) da Zcash Foundation ke kula da su, kuma an rubuta bayanansu a cikin Littafin ZF FROST.

*Aiwatarwa ta misali don ginawa da gwadawa.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

Asusun masu kariya ta sirri mai sa hannu da yawa da aka gina a kan FROST, tare da samar da maɓalli a rarrabe kuma babu mai tsara aiki na tsakiya. Shi ne magajin Ywallet da ake kula da shi. Duba jagorar sa hannu da yawa ta [Zkool](/guides/zkool-multisig).

*Gwada sa hannu da yawa da wallet a aikace.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST gwaji](/guides/ywallet-frost-demo)**

Haɗin FROST na farko. Ba a ƙara kula da Ywallet kuma ba za a sabunta shi don Ironwood ba.

*Karatun bayan fage kawai.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (a wajen Zcash)**

Aiwatarwa ta FROST da ake amfani da ita a aikace a tsarin sanya hannu bisa ƙa'ida na su, don Bitcoin, inda aka cire matakin share fage kuma duk mahalarta ke raba aikin mai haɗawa.

*Shaida ce cewa tsarin yana aiki a babban matakin samarwa.*

</div>

</div>

## Shafuka masu alaƙa

- [FROST, cikakken bayani na fasaha](/zcash-tech/frost): yarjejeniyar kanta (DKG, zagayen sanya hannu, da proofs na tsaro).
- [Ywallet FROST Jagorar gwaji](/guides/ywallet-frost-demo): bayani na baya kawai, ba a ƙara kula da Ywallet.
- [Maɓallan Duba](/zcash-tech/viewing-keys): damar karantawa kawai ga adireshoshin masu kariya ta sirri, a matsayin ƙarin kari ga tsarewa bisa ƙa'ida.
- [Zcash Kadarorin Masu Kariya ta Sirri](/zcash-tech/zcash-shielded-assets): FROST ma muhimmin tsarin maɓalli ne don fitar da ZSA.

## Albarkatu

- Takardar binciken [FROST (Komlo da Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: Yarjejeniyar FROST (IETF, Yuni 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- Aiwatarwar [Zcash Foundation FROST](https://frost.zfnd.org)
- [Chelsea Komlo — Menene Sa Hannun Dijital Bisa Ƙa'ida? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Sa Hannun Dijital Bisa Ƙa'ida](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Sa Hannun Dijital Bisa Ƙa'ida na Schnorr Mai Jure Matsala a Yanayin Asynchronous (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
