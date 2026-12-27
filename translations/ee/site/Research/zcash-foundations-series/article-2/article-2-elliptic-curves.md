# Elliptic Curves: Nukatae si Zcash ƒe Safui kple Adzɔgbeɖeɖe Wɔnana
##### Research Ŋgɔgbe tso [Annkkitaaa](https://github.com/Annkkitaaa)

![alt text](/content-images/image-10-c1097b22d7.webp)

### Mɔ ɖeka si wotu tso nukatae ƒe dzesiwo ŋu

> **Series:** *Zcash tso Dɔdzikpɔkpɔ Gbɔ* . **Article 2 . Elliptic Curves**
> **Audience:** ame siwo dze egɔme fifia. Míebu be wò nya ko tso [Article 1 (finite fields)](../article-1/article-1-finite-fields) ŋu: akɔntabubu si trɔna yi megbe le prime ƒe mod nu. Nya bubu aɖeke mehiã o.
> **Nu si wòaxɔ:** nɔnɔme si me bubu le o, eye si le nyateƒe me ku ɣe elliptic curves ŋu, "trapdoor" si wɔa wo nuteƒe, kple aleke tututu Zcash wɔa wo zu safuiwo kple adzɔgbeɖeɖewo.

[Article 1](../article-1/article-1-finite-fields) na mí xɔ dɔwɔƒe nyui aɖe na akɔntabubu: finite field. Gake field si woɖo ɖeka la nye nɔmba ko. Be míatu safuiwo kple "akpa si woɖe ɖo" si tso [Article 0](../article-0/article-0-shielded-transaction) la, Zcash hiã nu si ƒe dɔwɔwɔ le mɔ ɖeka si me dɔ sesẽ le: esi wòate ŋu aɖo ŋgɔ kaba, gake meɖo megbe o. Nu mae nye **elliptic curve**. Article sia tu e le gɔmedzedze, nɔnɔme hafi aljebra.

---

## 1. Nu ka ta wòle be nàbu e ŋu?

Privacy ƒe ɖoɖo ɖesiaɖe hiã **mɔ ɖeka**: dɔwɔwɔ si wòate ŋu atsɔ afɔ na ŋgɔ bɔbɔe, gake megbe xɔxɔ nye nu si mewɔ geɖe o.

Afɔ ka ta? Wò **secret key** nye nɔmba si wòɣla. Wò **public key** (kple wò address) doa tso e me eye wòɖea fia xexea katã. Ɖoɖo la ƒe dedienɔnɔ katã le nya ɖeka dzi: *ne ame aɖe kpɔ public key la, mate ŋu afɔ ayi megbe va wò secret key gbɔ o.* Ne woate ŋu awɔe la, woate ŋu asɔ wò ga.

Eya ta míhiã akɔntabubu dɔwɔwɔ si:

- **ŋgɔyiyi** (secret -> public) le bɔbɔe kple kabakaba, gake
- **megbedzɔdzɔ** (public -> secret) le sesẽ ale gbɔgbɔdɔwo katã siwo le anyigba dzi, eye wòawɔ dɔ ɣeyiɣi si xexea katã nɔa anyi hã, womate ŋu awui o.

Finite-field multiplication si le ʋɛ la mesɔ o; division wɔa eɖo ɖe edzi enumake (eya tututu nye Article 1 ƒe taɖodzinu). Míhiã nu si megbɔna "ɖo megbe" bɔbɔe o. Elliptic curves naa mí nu sia tututu, eye zi geɖe la, wo ƒe dzesiwo ƒoa ɖe wo ŋu le mɔ si dze na commitments ŋu. Míakpɔ ale si wòle.

---

## 2. Nɔnɔme: nukatae si ƒe dzesiwo wòate ŋu "atsɔ ɖe ɖeka"

Ɖe kriptografi ɣeyiɣi aɖe ɖo ɖa. **Elliptic curve** nye dzesiwo ƒe ɖoɖo ko `(x, y)` siwo ƒo kple equation si le ale:

```
y^2 = x^3 + ax + b
```

Le nɔmba siwo le anyigba dzi la, eɖea nukatae si le dzidzim ɖe edzi eye wòƒoa ɖe megbe la, zi geɖe eye wòkpɔa dɔ le ƒuƒu kple kɔsɔkɔsɔ:

![alt text](/content-images/image-14-1d2e8c25d2.webp)

Nu si wòawɔ wòagblɔ "wow" nye esi: **wòate ŋu "atsɔ ɖe ɖeka" nukatae ƒe dzesi eve be nàxɔ dzesi etɔ̃ le nukatae ma dzi.** Ema menye coordinatewo ƒe akɔntabubu si míenya o. Eyae nye mɔ si ƒe nɔnɔme tso geometri me, eye wòkpɔe bɔbɔe wu ale wòagblɔe.

### Chord ƒe ɖoɖo (tsɔ dzesi eve siwo medze ɖeka o ɖe ɖeka)

Be nàtsɔ `P + Q` ɖe ɖeka:

1. Ɖo dzesi siwo ƒo ɖe `P` kple `Q` ŋu.
2. Dzesi ma ƒoa curve la le teƒe bubu ɖeka ko. Yɔ e `R*`.
3. **Trɔ `R*` le horizontal axis dzi.** Trɔtrɔ mae nye ŋuɖoɖo la, `P + Q`.

![alt text](/content-images/image-11-61f3df1989.webp)

### Tangent ƒe ɖoɖo (tsɔ dzesi ɖeka ɖe eɖokui ŋu)

Be nàbu `P + P` (si woŋlɔ be `2P`) la, megali dzesi evelia si dzi nàado dzesi o, eya ta zã **tangent** ƒe dzesi le `P` ŋu, eye ekemegbe zã nuɖoɖo ma: "ƒo nukatae la zi etɔ̃, ekema trɔe."

Eyae nye dɔwɔwɔ la katã. Geometri ƒe ɖoɖo eve. Wo kple dzesiwo le elliptic curve la dzi wɔa nu si matematikatɔwo yɔna be **group**: dzesiwo ƒe ɖoɖo si "addition" wɔa dɔ nyuie le eme. Esi nye "zero" hã li.

### Dzesi si le ɣedzeɣi (curve la ƒe zero)

Nɔmba ƒe ɖoɖo ɖesiaɖe hiã `0`, nu si wòatsɔ ɖe nane ŋu la, wòatrɔ nane aɖeke o. Le elliptic curve dzi la, dzesi bubu si ŋu woyɔ be **dzesi si le ɣedzeɣi**, eye woŋlɔ be `O`, na dzesi sia ƒe dɔ. Àte ŋu aɖee nɔnɔme be "wòle dzi si kɔ wu," teƒe si vertical lines doa ɖeka. Ne wòatsɔ `O` kpe ɖe dzesi bubu ɖesiaɖe ŋu la, wòatrɔa dzesi ma o, abe ale si wòtsɔa `0` kpe ŋu ene.

---

## 3. Tso nɔnɔmewo gbɔ yi finite field gbɔ

Nukatae dzidzim le tsitre le dzi la nye *nɔnɔme* ko. Gake Zcash mewɔa dɔ kple real numbers o (wo trɔna eye wòɖea xɔxɔ fia, abe Article 1 gblɔ ene). Eya zã elliptic curve **le finite field dzi**: equation ma ke `y^2 = x^3 + ax + b`, gake akɔntabubu ɖesiaɖe wòwɔna mod prime.

Ne wòwɔe ale la, nukatae si le dzidzim le tsitre la bu ɖe **dots siwo le didi ɖe wo nɔewo ŋu**, dot ɖeka ɖe `(x, y)` pair ɖesiaɖe si sɔ kple equation la mod `p` ŋu. Emelea nɔnɔme abe curve ene o. Gake nya vevi lae nye esi:

> **Chord kple tangent ƒe aljebra kpɔa dɔ nyuie tɔgbui.** Formula siwo xɔa `P + Q` le geometri me la, fifia wòbu e kple finite-field akɔntabubu. Dots la wɔa group hã, kple `0` (dzesi si le ɣedzeɣi) ma ke.

Míawɔe nɔnɔme le kpɔɖeŋu sue aɖe si woɖo nyuie.

### Curve blibo aɖe si woɖo kple nu

Tsɔ `y^2 = x^3 + 2x + 2` le finite field `F_17` me. Ne wòbu dzesi ɖesiaɖe si sɔ la, ekpɔ **dzesi 18, kpe ɖe dzesi si le ɣedzeɣi ŋu = dzesi 19 katã.** Wo dometɔ aɖewo:

```
(0,6) (0,11) (3,1) (3,16) (5,1) (5,16) (6,3) (6,14) (7,6) (7,11) ...
```

Fifia tia dzesi `G = (5, 1)` eye nàtsɔe akpe ɖe eɖokui ŋu zi geɖe. Kpɔ nu si dzɔna (wo bu nuwɔwɔ ɖesiaɖe si le afisia la, wometsɔ ɖoɖo aɖe do kpe o):

| Ðoɖo | Dzesi | Ðoɖo | Dzesi |
|---|---|---|---|
| `1G` | (5, 1) | `11G` | (13, 10) |
| `2G` | (6, 3) | `12G` | (0, 11) |
| `3G` | (10, 6) | `13G` | (16, 4) |
| `4G` | (3, 1) | `14G` | (9, 1) |
| `5G` | (9, 16) | `15G` | (3, 16) |
| `6G` | (16, 13) | `16G` | (10, 11) |
| `7G` | (0, 6) | `17G` | (6, 14) |
| `8G` | (13, 7) | `18G` | (5, 16) |
| `9G` | (7, 6) | `19G` | **O (ɣedzeɣi)** |
| `10G` | (7, 11) | | |

Nu eve si wòle be nàbu ŋu:

- E **kpɔ dzesi 18 siwo le finitenyenye me katã, eye ekemegbe wòva `O`** le ɖoɖo 19 dzi, eye ekemegbe wòatrɔ gɔme ɖe edzi. Dzesi si wòtsɔ dze egɔme, `G`, "wɔa" group la katã; eya ta míeyɔe be **generator**.
- E nye group si woɖo nyuie: le kpɔɖeŋu me `1G + 2G = (5,1) + (6,3) = (10,6)`, si nye tututu `3G`. Addition la le eme nyuie, abe ale si group ɖoɖo hiã ene.

---

## 4. Trapdoor: scalar multiplication

Dzesi `1G, 2G, 3G, ...` ƒe tablɔ lae nye nu si kpeɖeŋu ɖe nu ɖesiaɖe ŋu. Dzesi ɖeka kpe ɖe eɖokui ŋu zi geɖe yɔna be **scalar multiplication**: dzesi `kG` gblɔna be "`G` kpe ɖe eɖokui ŋu zi `k`."

Fifia nu si wòle sue la. Bu mɔ eve siawo ŋu:

| Mɔ | Biabia | Sesẽ |
|---|---|---|
| **Ŋgɔyiyi** | Ne wòxɔ `k` kple `G` la, bu `kG` | **Bɔbɔe.** Xlɔ̃a `k` siwo le dzi kpɔkpɔ me tututu hã, dɔ si woyɔna be *double-and-add* wɔe le afɔ sue aɖewo me |
| **Megbedzɔdzɔ** | Ne wòxɔ `G` kple `kG` la, xɔ `k` | **Mewɔm o** le cryptography curve si le nyateƒe me dzi |

Mɔ eve la ƒe nɔnɔme ma nye **mɔ ɖeka** si míedi le Section 1. Megbedzɔ ƒe dɔ ("`k` ka wɔ dzesi sia?") yɔna be **Elliptic Curve Discrete Logarithm Problem (ECDLP)**, eye le curve siwo Zcash zã la dzi, dɔwɔwɔ aɖeke si wònya mewɔa e le teƒe si xexea ƒe dzidzime nuwɔwɔ ava nu la o.

![alt text](/content-images/image-12-86b9ace6cb.webp)

> Le míƒe `F_17` curve sue la me, *àte ŋu akpɔ* `k` le tablɔ la me, elabena dzesi 19 ko le eme. Curve siwo le nyateƒe me la ƒe dzesiwo sɔ le `2^(255)` ŋu. Tablɔ la anye abe edzi do wu xexea me atɔmewo ene, eya ta "kpɔe le tablɔ la me" menye mɔ aɖe o. Esi wòle sue lae wɔa be wòate ŋu asrɔ̃ le curve sue la me, eye eya ta menye dedienɔnɔ o.

---

## 5. Ale si safuiwo dona (nu si kpeɖeŋu)

Fifia míaxɔ nu ɖesiaɖe si hiã be míagblɔ cryptographic key si le nyateƒe me ŋu, eye dɔa le dzodzro:

> **Tia nɔmba si wòɣla `k`. Ɖe dzesi `kG` fia. Ema ko.**
> `k` nye wò **private key**. `kG` nye wò **public key**. Mɔ ɖeka (ECDLP) ɖea akɔntabubu be ame aɖeke mate ŋu atsɔ `kG` ayi megbe va `k` o.

Nya ɖeka sia, *public key nye secret scalar si woɖo ɖe generator si woɖo* lae nye ŋgɔgbe na Zcash ƒe gazazãsafuiwo, nukpɔsafuiwo kple gaɖoƒe ƒe dzesiwo. Safui ƒe tɔdziɖo blibo la tsɔ ɖoɖo bubuwo kpe ɖe e ŋu, gake mɔ ɖesiaɖe dona tso gɔme sia me.

### Nu si wòxɔ ɖe e ŋu: nu ka ta curve ƒe dzesiwo wɔa adzɔgbeɖeɖe nyuie

Ɗo ŋku "akpa si woɖe ɖo" (commitment) si tso Article 0, si wòle be wò **ɣla** nu si le eme gake wò **wɔwɔ ŋuɖoɖo mewɔ o**. Elliptic curves naa mí mɔ bɔbɔe aɖe be míatu adzɔgbeɖeɖe. Tia generator dzesi eve siwo wotsɔ ɖo ɖe ŋgɔ, `G` kple `H`, vevesese si wòɣla `v`, kple ɣlaɖoɖo nɔmba si mewɔ ɖoɖo aɖeke tso eme o `r`, eye nàwɔ:

```
Commitment  =  v.G  +  r.H
```

Emae nye **Pedersen adzɔgbeɖeɖe**, eye eɖo nu eve siwo míedi la:

- **Ɣaɣla:** ɣlaɖoɖo `r` ɖoa ŋuɖoɖo la ɖe curve la katã dzi, eya ta dzesi la meɖea nane aɖeke fia tso `v` ŋu o.
- **Ɖoɖoɖeɖe:** ECDLP wɔa be wòle sesẽ be woakpɔ `(v, r)` bubu si naa dzesi ma ke; eya ta màte ŋu atrɔ wò susu tso nu si nèɖo adzɔgbe ɖe ŋu o.

Nu bubu si wòxɔ ɖe e ŋu la wòanye vevi ŋutɔ le megbe: adzɔgbeɖeɖewo **ƒoa ɖe wo ŋu**. Adzɔgbeɖeɖe si le `v_1` ŋu kple adzɔgbeɖeɖe si le `v_2` ŋu ƒoa wɔ adzɔgbeɖeɖe si sɔ na `v_1 + v_2`. "Homomorphic" nɔnɔme siae naa Zcash te ŋu aɖase le megbe be ga si yina **me** gaɖoɖo me sɔ kple ga si wòdoa **goe**, si wòɣla xexlẽɖoɖo ɖesiaɖe me. Míatsɔe azã le Article 6.

---

## 6. Teƒe si esi le Zcash

Nɔnɔme ɖeka ɖeka le afisia eye wòate ŋu atsɔ akpɔe.

| Zcash ƒe ɖoɖo | Curve siwo wòzã | Dɔ si wòwɔna |
|---|---|---|
| **Sapling** (ŋgɔgbe) | **BLS12-381** kple curve bubu si wotsɔ do eme, si woyɔ be **Jubjub** | BLS12-381 na proof system la dɔ; woɖo Jubjub ɖe BLS12-381 ƒe scalar field dzi be key kple adzɔgbeɖeɖe ƒe dɔwɔwɔ nanye bɔbɔe *le* zero-knowledge proof me |
| **Orchard** (fifia) | **Pallas** kple **Vesta** ("Pasta" cycle la) | Pallas doa Orchard ƒe safuiwo kple adzɔgbeɖeɖewo; woɖo Pallas/Vesta ƒe kpekpeɖeŋu be wòawɔ proof siwo kɔkɔ ŋutɔ le bɔbɔe |

Nu ka ta curve ɖeka wo "doa eme" le bubu ƒe field me, eye nu ka ta curve eve ƒe *cycle* nya vevi, nye nya siwo le nyateƒe me eye wòle vevi, gake woana le proof-system articles me. Fifia nyateƒe si míexɔ la dze: **Zcash key ɖesiaɖe nye scalar si woɖo ɖe generator ŋu, eye Zcash commitment ɖesiaɖe nye curve ƒe dzesiwo ƒe kpekpeɖeŋu**, eye wònɔna le curve siwo ŋu woɖo ŋkɔ la dometɔ ɖeka dzi.

![alt text](/content-images/image-13-ffdd703c60.webp)

---

## 7. Nya si le nyateƒe me la

Nu sue aɖewo si míewɔ be agbalẽ sia nanye bɔbɔe. Míezã **short Weierstrass** ƒe nɔnɔme (`y^2 = x^3 + ax + b`); Zcash ƒe curvewo zi geɖe woŋlɔna le nɔnɔme bubu si sɔ kple esi, (Jubjub nye *twisted Edwards* curve) si wòtia le kabakaba kple dedienɔnɔ ta, gake group ƒe susu la mesɔ o. Míegblɔ point-addition formula si wòle ŋutɔ ŋu o (eŋlɔna le aljebra me abe "nukatae ƒe dzesi etɔ̃, ekema trɔe" ene), eye míetsɔ nu siwo ɖe gbe le curve ƒe nɔƒe, cofactor kple "pairings" ɖa, siwo wòanye vevi le proof-system articles me. Nu siawo katã metrɔa nɔnɔme la o; wòwɔa e ŋu kpɔɖeŋu nyuie.

---

## 8. Nu si míesrɔ̃

- Privacy ƒe ɖoɖo hiã **mɔ ɖeka**: ŋgɔyiyi le bɔbɔe, megbedzɔdzɔ le sesẽ. Elliptic curves naa mí eɖeka.
- **Elliptic curve** nye dzesiwo ƒe ɖoɖo si sɔ kple `y^2 = x^3 + ax + b`, eye wòate ŋu **atsɔ dzesiwo ɖe ɖeka** kple geometri ƒe **chord kple tangent** ɖoɖo, eye dzesi vevi si le **ɣedzeɣi** wɔa dɔ abe zero ene.
- Le **finite field** me la, curve la zu dots siwo le didi ɖe wo nɔewo ŋu, gake addition ma ke kpɔa dɔ, eye dzesiwo wɔa **group**. (Kpɔɖeŋu si woɖo la: `y^2 = x^3 + 2x + 2` le `F_17` dzi la, dzesi 19 le e ŋu, eye `G = (5,1)` wɔa wo katã.)
- **Scalar multiplication** `kG` le bɔbɔe be woabu, gake megbedzɔdzɔ le sesẽ: **ECDLP**. Eyae nye trapdoor la.
- **Safuiwo:** private key `k`, public key `kG`. **Adzɔgbeɖeɖewo:** Pedersen wɔa `v.G + r.H`, si ɣlaa nu, ɖoa nu ɖe eme, eye wòate ŋu "atsɔ ɖe ɖeka."
- Le **Zcash** me la, Sapling zã **BLS12-381 + Jubjub**, eye Orchard zã **Pallas/Vesta (Pasta)** curvewo; key kple adzɔgbeɖeɖe ɖesiaɖe le wo dzi.

---

## Glosari

| Nya | Gɔmeɖeɖe si le bɔbɔe me |
|---|---|
| **Elliptic curve** | Dzesi siwo sɔ kple `y^2 = x^3 + ax + b`, kple dzesiwo ƒe "addition" vevi aɖe |
| **Point addition** | Chord kple tangent ƒe ɖoɖo: dzesi eve dome ƒo dzesi, xɔ dzesi etɔ̃lia, trɔe |
| **Dzesi si le ɣedzeɣi (`O`)** | Curve la ƒe "zero"; ne wotsɔe kpe nane ŋu la, etrɔa nane o |
| **Generator (`G`)** | Dzesi si nye gɔmedzedze; eƒe nɔɖeɖewo wɔa be wòakpɔ group la katã le megbe |
| **Scalar multiplication (`kG`)** | Tsɔ `G` kpe ɖe eɖokui ŋu zi `k`; ŋgɔyiyi le bɔbɔe, megbedzɔdzɔ le sesẽ |
| **ECDLP** | Dɔ si me sesẽ be woaxɔ `k` tso `kG` me; eyae nye dedienɔnɔ ƒe gɔmeɖoɖo |
| **Pedersen adzɔgbeɖeɖe** | `v.G + r.H`; akpa si woɖe ɖo si ɣla, ɖoa nu ɖe eme, eye wòƒoa ɖe e ŋu |

---

## FAQ

**Nu ka ta curvewo, si wòzã nɔmba gãwo mod prime la o?**
Eve siawo katã ate ŋu ana mɔ ɖeka, gake elliptic curves naa dedienɔnɔ ma ke kple safui sue wu eye dɔwɔwɔwo nanye kabakaba, eye wo ƒe dzesi akɔntabubu dze na commitmentwo ŋutɔ.

**Èɖo go be ECDLP le sesẽ?**
Womeɖo go be wòmeate ŋu awɔe o, gake ƒe geɖe siwo me kɔta ŋutɔ wotsɔ dze nuwɔwɔ ƒe curve siwo woɖo nyuie ŋu la, mekpɔ atak si wòwɔna le kabakaba o. Dedienɔnɔ la le susu si woɖo nyuie ŋu dzi.

**Quantum computer ate ŋu agbã e?**
Quantum computer si wòkɔ ŋutɔ ate ŋu agbã ECDLP. Emae nye ŋuɖoɖo si wòle le eme le industry la katã me, eye wòle nusiwo wosrɔ̃ le fifia; curve siwo míezã egbea le dedienɔnɔ le classical computers ŋu.

**Nu ka ta Zcash zã curve ɖeka wu?**
Dɔ siwo mesɔ o. Curve ɖeka doa zero-knowledge proof system la; bubu (si wotsɔ do ŋgɔ ƒe field me) wɔa be in-proof key kple commitment dɔwɔwɔwo nanye kabakaba. Article siwo gbɔna la gblɔ nu ka ta kpekpeɖeŋu ma le vevi.

---

### Ɖo wò susu kpɔ

Zã tablɔ si woɖo nyuie le Section 3 me, nu kae nye `9G + 10G` le míƒe curve sue la dzi? Eye nu ka wòɖe fia tso `G` ŋu? *(Ŋuɖoɖo le te.)*

<details><summary>Ŋuɖoɖo</summary>

`9 + 10 = 19`, eye míekpɔ be `19G = O`, dzesi si le ɣedzeɣi. Eya ta `9G + 10G = O`. Ema fia be `10G` nye `9G` ƒe **negative** (additive inverse): dzesi eve siwo ƒoa wɔ "zero" dzesi. Le curve dzi la, dzesi ɖeka ƒe negative nye eƒe ɖeɖeɖe le x-axis ƒe akpa bubu dzi, eye nyateƒe, `9G = (7,6)` kple `10G = (7,11)` ƒe `x` sɔ, eye woƒe `y`-values ƒoa wɔ `17 = 0 (mod 17)`. Ɖoɖo la kpe ɖe eɖokui ŋu nyuie, eye emae nye nu si nya "group" ɖoa kpeɖeŋu.

</details>

---

### Nu si gbɔna

**Article 3 . Hashing kple adzɔgbeɖeɖewo:** míakɔ "akpa si woɖe ɖo si le nukunu me" la ɖe eme nyuie. Fifia wòkpɔ mɔ ɖeka si wòate ŋu atu commitment tso curve ƒe dzesiwo me; ekemegbe míabia nu si ɣaɣla kple ɖoɖoɖeɖe gɔmeɖeɖe le, míakpɔ hash functions, eye míakpe wo eve ɖe didienu commitments siwo wɔa be Zcash payment ɖesiaɖe nanye dedie ŋu.

*Eka ɖe* Zcash tso Dɔdzikpɔkpɔ Gbɔ *series la me na* [ZecHub](https://zechub.org). Wòle CC BY-SA 4.0 ƒe mɔɖeɖe nu.*
