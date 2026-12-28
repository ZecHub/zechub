# Eliptik Eğriler: Zcash'ın Anahtarları ve Kriptografik Taahhütleri Nerede Doğar
##### [Annkkitaaa](https://github.com/Annkkitaaa) tarafından yapılan özgün araştırma

![alt text](/content-images/image-10-c1097b22d7.webp)

### Bir eğri üzerindeki noktalardan oluşan tek yönlü yol

> **Seri:** *Zcash İlk İlkelerden* . **Makale 2 . Eliptik Eğriler**
> **Hedef kitle:** konuya yeni başlayanlar. Yalnızca [Makale 1 (sonlu cisimler)](../article-1/article-1-finite-fields) konusunu bildiğinizi varsayıyoruz: asal bir modda döngüsel aritmetik. Başka bir ön bilgi gerekmiyor.
> **Bu makalenin sonunda:** eliptik eğriler, onları kullanışlı kılan “arka kapı” ve Zcash'ın bunları anahtarlara ve kriptografik taahhütlere tam olarak nasıl dönüştürdüğü hakkında sezgisel ve doğru bir anlayış kazanacaksınız.

[Makale 1](../article-1/article-1-finite-fields), aritmetik için kusursuz bir oyun alanı sunmuştu: sonlu cisim. Ancak tek başına bir cisim yalnızca sayılardan ibarettir. [Makale 0](../article-0/article-0-shielded-transaction)'daki anahtarları ve “mühürlü zarfları” oluşturmak için Zcash'ın özel, tek yönlü bir zorluk sunan bir nesneye ihtiyacı var: ileri yönde hesaplaması kolay, tersine çevirmesi ise uygulamada imkânsız. Bu nesne **eliptik eğridir**. Bu makale, cebirden önce sezgiye odaklanarak konuyu temelden kuruyor.

---

## 1. Neden önemsemelisiniz?

Her gizlilik sistemi **tek yönlü bir yola** ihtiyaç duyar: ileri yönde ilerlemesi son derece kolay, geri dönmesi ise pratikte imkânsız bir işleme.

Nedeni şu. **Gizli anahtarınız**, sakladığınız bir sayıdır. **Açık anahtarınız** (ve adresiniz) bu sayıdan türetilir ve dünyayla paylaşılır. Sistemin tüm güvenliği tek bir gerçeğe dayanır: *Açık anahtarı bilen hiç kimse gizli anahtarınıza geriye doğru ulaşamaz.* Ulaşabilselerdi paranızı harcayabilirlerdi.

Bu yüzden şu matematiksel işleme ihtiyacımız var:

- **İleri** yönde (gizli -> açık) hızlı ve kolay olmalı, ancak
- **Geri** yönde (açık -> gizli) o kadar zor olmalı ki Dünya'daki bütün bilgisayarlar evrenin ömrü boyunca çalışsa bile bitirememeli.

Sonlu cisimlerde sıradan çarpma yeterli değildir; bölme işlemi onu anında tersine çevirir (Makale 1'in tüm amacı buydu). Kolay bir “geri al” düğmesi olmayan bir şeye ihtiyacımız var. Eliptik eğriler tam da bunu sağlar; ayrıca noktaları, kriptografik taahhütler oluşturmak için kusursuz bir şekilde birleştirilebilir. Nasıl olduğuna bakalım.

---

## 2. Sezgi: Noktalarını “toplayabildiğiniz” bir eğri

Bir anlığına kriptografiyi unutun. **Eliptik eğri**, `(x, y)` biçiminde bir denklemi sağlayan noktaların kümesidir:

```
y^2 = x^3 + ax + b
```

Sıradan sayılar üzerinde, çoğu zaman yuvarlak bir döngüsü ve iki kuyruğu olan, düzgün ve kıvrımlı bir eğri gibi görünür:

![alt text](/content-images/image-14-1d2e8c25d2.webp)

Asıl şaşırtıcı olan şu: **Bu eğri üzerindeki iki noktayı “toplayıp” aynı eğri üzerinde üçüncü bir nokta elde edebilirsiniz.** Bu, koordinatların bildiğimiz anlamda toplanması değildir. Geometrik bir kuraldır ve anlatmaktansa *görmek* daha kolaydır.

### Kiriş kuralı (iki farklı noktayı toplama)

`P + Q`'yı toplamak için:

1. `P` ve `Q`'den geçen düz bir çizgi çizin.
2. Bu çizgi eğriye tam bir noktada daha değecektir. Bu noktaya `R*` diyelim.
3. **`R*`'ı yatay eksenin karşı tarafına yansıtın.** Bu yansıma, cevap olan `P + Q`'dır.

![alt text](/content-images/image-11-61f3df1989.webp)

### Teğet kuralı (bir noktayı kendisiyle toplama)

`P + P`'yı hesaplamak için (`2P` biçiminde yazılır), üzerinden çizgi geçirecek ikinci bir nokta yoktur. Bu yüzden `P` noktasındaki **teğet** çizgisini kullanın, ardından aynı “üçüncü kesişim, sonra yansıtma” adımlarını izleyin.

İşlemin tamamı bundan ibaret. İki geometrik kural. Bu kurallarla eliptik eğrinin noktaları, matematikçilerin **grup** dediği yapıyı oluşturur: iyi tanımlanmış bir “toplamaya” sahip bir küme. Bir de “sıfır” elemanı vardır.

### Sonsuzdaki nokta (eğrinin sıfırı)

Her sayı sisteminde, toplandığında hiçbir şeyi değiştirmeyen bir `0` gerekir. Eliptik eğride bu rolü, `O` ile gösterilen **sonsuzdaki nokta** adlı özel bir nokta üstlenir. Bunu “sonsuzca yukarıda” bulunan, dikey çizgilerin buluştuğu yer olarak düşünebilirsiniz. `O`'ı herhangi bir noktaya eklemek onu değiştirmez; tıpkı `0` eklemek gibi.

---

## 3. Şekillerden sonlu cisme

Yukarıdaki düzgün eğri *sezgiyi* anlatıyor. Ancak Zcash gerçek sayıları kullanmaz (Makale 1'de belirtildiği gibi, gerçek sayılar yuvarlamaya ve boyut bilgisinin sızmasına yol açar). Bunun yerine **sonlu cisim üzerindeki** bir eliptik eğriyi kullanır: Aynı `y^2 = x^3 + ax + b` denklemi, ancak tüm aritmetik asal bir modda yapılır.

Bunu yaptığınızda güzel eğri, denklemi `p` modunda sağlayan her bir `(x, y)` çifti için bir nokta olacak şekilde **birbirinden kopuk noktalara** dağılır. Artık eğriye hiç benzemez. Ancak kritik nokta şudur:

> **Kiriş ve teğet kuralının cebiri hâlâ kusursuzca çalışır.** `P + Q`'yı geometrik olarak bulmak için kullanılan formüller, artık sonlu cisim aritmetiğiyle hesaplar. Noktalar, aynı `0`'la (sonsuzdaki noktayla) birlikte hâlâ bir grup oluşturur.

Bunu küçük ve bütünüyle doğrulanmış bir örnekle somutlaştıralım.

### Tam bir eğrinin kesin hesaplaması

Sonlu cisim `F_17` üzerinde `y^2 = x^3 + 2x + 2`'yı ele alalım. Geçerli bütün noktaları hesapladığımızda **tam 18 nokta ve sonsuzdaki noktayla birlikte toplam 19 nokta** elde ederiz. Bunlardan birkaçı:

```
(0,6) (0,11) (3,1) (3,16) (5,1) (5,16) (6,3) (6,14) (7,6) (7,11) ...
```

Şimdi `G = (5, 1)` noktasını seçip kendisiyle tekrar tekrar toplayın. Ne olduğuna bakın (aşağıdaki her satır tahmin edilmedi, hesaplandı):

| Adım | Nokta | Adım | Nokta |
|---|---|---|---|
| `1G` | (5, 1) | `11G` | (13, 10) |
| `2G` | (6, 3) | `12G` | (0, 11) |
| `3G` | (10, 6) | `13G` | (16, 4) |
| `4G` | (3, 1) | `14G` | (9, 1) |
| `5G` | (9, 16) | `15G` | (3, 16) |
| `6G` | (16, 13) | `16G` | (10, 11) |
| `7G` | (0, 6) | `17G` | (6, 14) |
| `8G` | (13, 7) | `18G` | (5, 16) |
| `9G` | (7, 6) | `19G` | **O (sonsuzluk)** |
| `10G` | (7, 11) | | |

Dikkat edilmesi gereken iki nokta:

- **18 sonlu noktanın tümünü ziyaret edip 19. adımda `O`'a ulaşır**, sonra aynı döngüyü tekrar eder. Başlangıç noktası `G` grubun tamamını “üretir”; bu nedenle ona **üreteç** deriz.
- Bu, doğrulanmış bir gruptur: Örneğin `1G + 2G = (5,1) + (6,3) = (10,6)` ve bu, tam olarak `3G`'dır. Toplama kendi içinde tutarlıdır; bir grubun gerektirdiği de budur.

---

## 4. Arka kapı: skaler çarpım

`1G, 2G, 3G, ...` tablosu her şeyin özüdür. Bir noktayı tekrar tekrar kendisiyle toplamak **skaler çarpım** olarak adlandırılır: `kG` noktası, “`G` noktasının kendisiyle `k` kez toplanması” demektir.

Şimdi sihir başlıyor. İki yönü ele alalım:

| Yön | Soru | Zorluk |
|---|---|---|
| **İleri** | `k` ve `G` verildiğinde `kG`'yı hesaplayın | **Kolay.** Astronomik büyüklükte `k` değerleri için bile, *ikiye katla ve topla* adı verilen bir yöntem bunu birkaç yüz adımda hesaplar |
| **Geri** | `G` ve `kG` verildiğinde `k`'yı bulun | Gerçek bir kriptografik eğride **uygulamada imkânsızdır** |

Bu asimetri, 1. bölümde aradığımız **tek yönlü yoldur**. Geriye doğru çözülmesi gereken problem (“Bu noktayı hangi `k` üretti?”) **Eliptik Eğri Ayrık Logaritma Problemi (ECDLP)** olarak adlandırılır. Zcash'ın kullandığı eğrilerde, evrenin ısıl ölümünden önce bu problemi çözen bilinen bir yöntem yoktur.

![alt text](/content-images/image-12-86b9ace6cb.webp)

> Oyuncak `F_17` eğrimizde, sadece 19 noktası olduğu için `k`'yı tablodan okuyabilirsiniz. Gerçek eğrilerde yaklaşık `2^(255)` nokta vardır. Tablo, evrendeki atomlardan daha fazla satıra sahip olurdu; bu yüzden “tablodan okumak” mümkün değildir. Oyuncak eğrinin küçük olması, onu öğretilebilir kılar ve aynı zamanda güvenli olmamasının nedenidir.

---

## 5. Anahtarlar nasıl doğar (sonuç)

Artık gerçek bir kriptografik anahtarı açıklamak için gereken her şeye sahibiz. Açıklaması şaşırtıcı derecede basit:

> **`k` gizli bir sayı seçin. `kG` noktasını yayımlayın. Hepsi bu.**
> `k` **özel anahtarınızdır**. `kG` **açık anahtarınızdır**. Tek yönlü yol (ECDLP), hiç kimsenin `kG`'yı alıp geriye doğru `k`'ya ulaşamamasını sağlar.

Bu tek fikir, *bir açık anahtarın sabit bir üreteçle çarpılmış gizli bir skaler olması*, Zcash'ın harcama anahtarlarının, görüntüleme anahtarlarının ve adreslerinin temelini oluşturur. Anahtar ağacının tamamı bunun üzerine daha fazla yapı ekler, ancak her dal bu kökten büyür.

### Ek bilgi: Eğri noktaları neden kusursuz kriptografik taahhütler oluşturur?

Makale 0'daki, içeriği **gizlemesi** ama **sahtesinin yapılmasının imkânsız olması** gereken “mühürlü zarfı” (kriptografik taahhüdü) hatırlayın. Eliptik eğriler bunu oluşturmak için temiz bir yöntem sunar. Sabit, herkese açık iki üreteç noktası olan `G` ve `H`'ı, `v` gizli değerini ve `r` rastgele körleme sayısını alın ve şu ifadeyi oluşturun:

```
Commitment  =  v.G  +  r.H
```

Bu bir **Pedersen kriptografik taahhüttür** ve istediğimiz iki özelliği de taşır:

- **Gizleme:** Rastgele `r` sonucu tüm eğriye yayar; dolayısıyla nokta, `v` hakkında hiçbir şey açığa çıkarmaz.
- **Bağlayıcılık:** ECDLP, aynı noktayı veren *farklı bir* `(v, r)` bulmayı uygulanamaz kılar; böylece neyi taahhüt ettiğiniz konusunda fikrinizi değiştiremezsiniz.

Daha sonra paha biçilmez olduğu anlaşılacak ek bir özellik daha var: Bu kriptografik taahhütler **toplanabilir**. `v_1` için verilen kriptografik taahhüt ile `v_2` için verilen kriptografik taahhüdün toplamı, `v_1 + v_2` için geçerli bir kriptografik taahhüttür. Bu “homomorfik” özellik, Zcash'ın daha sonra herhangi bir miktarı açığa çıkarmadan, bir işleme *giren* paranın *çıkan* paraya eşit olduğunu kanıtlamasını sağlar. Bunu yaklaşık Makale 6'da kullanacağız.

---

## 6. Zcash'ta bunun yeri

İzler somut ve doğrulanabilir.

| Zcash tasarımı | Kullandığı eğriler | Rolü |
|---|---|---|
| **Sapling** (eski) | **BLS12-381** ve **Jubjub** adlı, içine gömülü bir eğri | BLS12-381 kanıt sistemini taşır; Jubjub, anahtar ve kriptografik taahhüt işlemlerinin sıfır bilgi kanıtının *içinde* düşük maliyetle yapılabilmesi için BLS12-381'in skaler cismi üzerinde kurulur |
| **Orchard** (güncel) | **Pallas** ve **Vesta** (“Pasta” döngüsü) | Pallas, Orchard'ın anahtarlarını ve kriptografik taahhütlerini taşır; Pallas/Vesta eşleşmesi, gelişmiş kanıtları verimli kılacak şekilde özel olarak düzenlenmiştir |

Bir eğrinin neden başka bir eğrinin cismine “gömüldüğü” ve iki eğriden oluşan bir *döngünün* neden işe yaradığı gerçek ve önemli sorulardır; ancak bunların yanıtları kanıt sistemi makalelerinde. Şimdilik şu çıkarım yeterli: **Her Zcash anahtarı bir üreteçle çarpılmış bir skalerdir ve her Zcash kriptografik taahhüdü bu adlandırılmış eğrilerden biri üzerinde yaşayan eğri noktalarının toplamıdır.**

![alt text](/content-images/image-13-ffdd703c60.webp)

---

## 7. Açık bir uyarı

Okunabilirliği korumak için birkaç basitleştirme yaptık. **Kısa Weierstrass** biçimini kullandık (`y^2 = x^3 + ax + b`). Zcash'ın eğrileri çoğu zaman verimlilik ve güvenlik için seçilen, eşdeğer başka biçimlerde yazılır (Jubjub bir *bükülmüş Edwards* eğrisidir); ancak grup fikri aynıdır. Nokta toplamanın kesin formüllerini tanımlamadık (bunlar “üçüncü kesişim, sonra yansıtma” kuralının cebirsel karşılığıdır). Eğri mertebesi, kofaktörler ve kanıt sistemi makalelerinde önem kazanan “eşleşmeler” gibi incelikleri de bir kenara bıraktık. Bunların hiçbiri sezgiyi değiştirmez; aksine, onu keskinleştirir.

---

## 8. Özet

- Bir gizlilik sistemi **tek yönlü bir yola** ihtiyaç duyar: ileri yönde kolay, geri yönde uygulanamaz olmalı. Eliptik eğriler böyle bir yol sağlar.
- **Eliptik eğri**, `y^2 = x^3 + ax + b` koşulunu sağlayan noktaların kümesidir. Noktaları, özel bir **sonsuzdaki nokta** sıfır görevi görürken geometrik **kiriş ve teğet** kuralıyla **toplanabilir**.
- **Sonlu cisim** üzerinde eğri nokta kümelerine dönüşür; ancak aynı toplama kuralı işler ve noktalar bir **grup** oluşturur. (Doğrulanmış örnek: `F_17` üzerindeki `y^2 = x^3 + 2x + 2` 19 noktaya sahiptir ve `G = (5,1)` bu noktaların tümünü üretir.)
- **Skaler çarpım** `kG` kolayca hesaplanabilir ama tersine çevrilmesi uygulanamaz: **ECDLP**. Arka kapı budur.
- **Anahtarlar:** özel anahtar `k`, açık anahtar `kG`. **Kriptografik taahhütler:** Pedersen, gizleyen, bağlayan ve kolayca **toplanabilen** `v.G + r.H`'ı oluşturur.
- **Zcash'ta**, Sapling **BLS12-381 + Jubjub** eğrilerini, Orchard ise **Pallas/Vesta (Pasta)** eğrilerini kullanır; her anahtar ve kriptografik taahhüt bu eğriler üzerinde yaşar.

---

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| **Elliptic curve** | `y^2 = x^3 + ax + b` koşulunu sağlayan ve özel bir “toplama” işlemine sahip noktalar |
| **Point addition** | Kiriş ve teğet kuralı: İki noktadan çizgi geçir, üçüncü kesişim noktasını al ve yansıt |
| **Point at infinity (`O`)** | Eğrinin “sıfırı”; eklendiği şeyi değiştirmez |
| **Generator (`G`)** | Katları zamanla grubun tamamını kapsayan bir temel nokta |
| **Scalar multiplication (`kG`)** | `G`'ı kendiyle `k` kez toplama; ileri yönde kolay, tersine çevirmesi zor |
| **ECDLP** | Güvenliğin temeli olan, `kG`'ten `k`'ı bulma zorluğu |
| **Pedersen commitment** | `v.G + r.H`; gizleyen, bağlayan ve toplanabilen mühürlü bir zarf |

---

## SSS

**Asal modda büyük sayılar kullanmak yerine neden eğriler kullanılıyor?**
İkisi de tek yönlü bir yol sağlayabilir; ancak eliptik eğriler çok daha küçük anahtarlarla ve daha hızlı işlemlerle aynı güvenliği sağlar. Ayrıca noktaların aritmetiği, kriptografik taahhütler için idealdir.

**ECDLP'nın zor olduğu kanıtlandı mı?**
İmkânsız olduğu *kanıtlanmadı*, ancak onlarca yıllık yoğun çabaya rağmen iyi seçilmiş eğrilere yönelik verimli bir saldırı bulunamadı. Güvenlik, kapsamlı biçimde sınanmış bu varsayıma dayanır.

**Kuantum bilgisayar bunu kırabilir mi?**
Yeterince büyük bir kuantum bilgisayar ECDLP'ı kırabilir. Bu, sektör genelinde uzun vadeli olduğu bilinen bir endişe ve aktif bir araştırma alanıdır; günümüzün eğrileri klasik bilgisayarlara karşı güvenli kalıyor.

**Zcash neden birden fazla eğri kullanıyor?**
Farklı işler için. Bir eğri sıfır bilgi kanıt sistemini taşır; başka bir eğri ise (ilk eğrinin cismine gömülü olarak) kanıt içindeki anahtar ve kriptografik taahhüt işlemlerini verimli kılar. Sonraki makaleler bu eşleşmenin neden önemli olduğunu açıklıyor.

---

### Sezgilerinizi sınayın

3. bölümdeki doğrulanmış tabloyu kullanarak, oyuncak eğrimizde `9G + 10G` nedir? Bu yanıt, `G` hakkında ne söylüyor? *(Yanıt aşağıda.)*

<details><summary>Yanıt</summary>

`9 + 10 = 19` ve `19G = O`'ün sonsuzdaki nokta olduğunu gördük. Yani `9G + 10G = O`. Bu, `9G`'nın **negatifinin** (toplamsal tersinin) `10G` olduğu anlamına gelir: Toplandıklarında “sıfır” noktasını veren iki nokta. Eğri üzerinde bir noktanın negatifi, x eksenine göre ayna görüntüsüdür. Gerçekten de `9G = (7,6)` ve `10G = (7,11)` aynı `x` değerine sahiptir ve `y` değerleri toplamı `17 = 0 (mod 17)` eder. Yapı bütünüyle tutarlıdır; “grup olması”nın garanti ettiği de tam olarak budur.
</details>

---

### Sırada ne var

**Makale 3 . Hashleme ve kriptografik taahhütler:** “sihirli mühürlü zarfı” hakkıyla açacağız. Artık eğri noktalarından kriptografik taahhüt oluşturmanın bir yolunu gördünüz. Sırada gizleme ve bağlayıcılığın gerçekte ne anlama geldiğini öğrenmek, hash işlevleriyle tanışmak ve her Zcash payment'ın temelini oluşturan note kriptografik taahhütleriyle bunları ilişkilendirmek var.

*[ZecHub](https://zechub.org) için hazırlanmış, İlk İlkelerden serisinin Zcash bölümüdür. CC BY-SA 4.0 lisansıyla lisanslanmıştır.*
