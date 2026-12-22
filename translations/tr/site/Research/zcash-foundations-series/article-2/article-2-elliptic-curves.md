# Eliptik Eğriler: Zcash Anahtarları ve Kriptografik Taahhütleri Nerede Doğar
##### [Annkkitaaa](https://github.com/Annkkitaaa) tarafından özgün araştırma

![alt text](/content-images/image-10-c1097b22d7.webp)

### Bir eğri üzerindeki noktalardan oluşan tek yönlü yol

> **Seri:** *Zcash İlk İlkelerden* . **Makale 2 . Eliptik Eğriler**
> **Hedef kitle:** yeni başlayanlar. Yalnızca [Makale 1 (sonlu cisimler)](../article-1/article-1-finite-fields) konusunu bildiğinizi varsayıyoruz: Bir asal sayıya göre mod alınarak yapılan, başa saran aritmetik. Başka bir ön bilgi gerekmiyor.
> **Bu makalenin sonunda öğrenecekleriniz:** Eliptik eğrilerin sezgisel ve doğru bir resmi, onları kullanışlı kılan “arka kapı” ve Zcash'in onları anahtarlara ve kriptografik taahhütlere nasıl dönüştürdüğü.

[Makale 1](../article-1/article-1-finite-fields) bize aritmetik için kusursuz bir oyun alanı sundu: sonlu cisim. Ancak bir cisim tek başına yalnızca sayılardan ibarettir. [Makale 0](../article-0/article-0-shielded-transaction)'daki anahtarları ve “mühürlü zarfları” oluşturmak için Zcash'in özel, tek yönlü bir zorluğa sahip bir nesneye ihtiyacı var: ileri yönde hesaplamak kolay, tersine çevirmek ise pratikte imkânsız olmalı. Bu nesne bir **eliptik eğridir**. Bu makalede onu en başından, cebirden önce sezgiyle kuracağız.

---

## 1. Neden önemsemelisiniz?

Her gizlilik sistemi **tek yönlü bir yola** ihtiyaç duyar: İleri yönde ilerlemesi çok kolay, geri dönmesi ise fiilen imkânsız olan bir işlem.

Nedeni şöyle. **Gizli anahtarınız**, sakladığınız bir sayıdır. **Açık anahtarınız** (ve adresiniz) bu sayıdan türetilir ve herkesle paylaşılır. Sistemin güvenliği tek bir gerçeğe dayanır: *Açık anahtar verildiğinde hiç kimse geriye doğru giderek gizli anahtarınızı bulamaz.* Bulabilselerdi paranızı harcayabilirlerdi.

Bu yüzden, şu özelliklere sahip bir matematiksel işleme ihtiyacımız var:

- **İleri yönde** (gizli -> açık) ilerlemek hızlı ve kolay olmalı, ancak
- **Geri yönde** (açık -> gizli) ilerlemek o kadar zor olmalı ki, Dünya'daki tüm bilgisayarlar evrenin ömrü boyunca çalışsa bile işlemi tamamlayamamalı.

Sonlu cisimde sıradan çarpma yeterli değil; bölme işlemi çarpmayı anında geri alır (Makale 1'in bütün amacı buydu). Kolayca basılabilecek bir “geri al” düğmesi olmayan bir şeye ihtiyacımız var. Eliptik eğriler tam da bunu sağlar; ayrıca noktaları, kriptografik taahhütler oluşturmak için kusursuz biçimde birleştirilebilir. Nasıl olduğuna bakalım.

---

## 2. Sezgi: Noktalarını “toplayabildiğiniz” bir eğri

Bir anlığına kriptografiyi unutun. **Eliptik eğri**, yalnızca şu biçimdeki bir denklemi sağlayan noktalar kümesidir: `(x, y)`

```
y^2 = x^3 + ax + b
```

Sıradan sayılar üzerinde bu, genellikle yuvarlak bir döngüsü ve iki kuyruğu olan, düzgün ve kıvrımlı bir eğri gibi görünür:

![alt text](/content-images/image-14-1d2e8c25d2.webp)

Gerçekten şaşırtıcı olan şudur: **Bu eğri üzerindeki iki noktayı “toplayıp” aynı eğri üzerinde üçüncü bir nokta elde edebilirsiniz.** Bu, koordinatların sıradan toplamı değildir. Geometrik bir kuraldır ve anlatmaktansa *görmek* daha kolaydır.

### Kiriş kuralı (iki farklı noktayı toplama)

`P + Q` noktalarını toplamak için:

1. `P` ve `Q` noktalarından geçen düz bir çizgi çizin.
2. Bu çizgi eğriyi tam olarak bir başka noktada keser. Bu noktaya `R*` diyelim.
3. **`R*` noktasını yatay eksene göre yansıtın.** Bu yansıma, yanıt olan `P + Q`'dır.

![alt text](/content-images/image-11-61f3df1989.webp)

### Teğet kuralı (bir noktayı kendisiyle toplama)

`P + P`'i hesaplamak için (`2P` olarak yazılır), doğru çizeceğiniz ikinci bir nokta yoktur. Bu yüzden `P` noktasındaki **teğet** doğruyu kullanır, ardından “üçüncü kesişim, sonra yansıtma” adımlarını izlersiniz.

İşlemin tamamı bundan ibaret. İki geometrik kural. Bu kurallarla eliptik eğrinin noktaları, matematikçilerin **grup** dediği yapıyı oluşturur: düzgün tanımlanmış bir “toplama” işlemine sahip bir küme. Hatta bir “sıfır” noktası da vardır.

### Sonsuzdaki nokta (eğrinin sıfırı)

Her sayı sisteminin, toplandığında hiçbir şeyi değiştirmeyen bir `0` öğesine ihtiyacı vardır. Eliptik eğride bu görevi **sonsuzdaki nokta** adı verilen özel bir nokta üstlenir ve `O` ile gösterilir. Bunu, dikey doğruların kesiştiği “sonsuzca yukarıdaki” bir yer olarak düşünebilirsiniz. Herhangi bir noktaya `O` eklemek o noktayı değiştirmez; tıpkı `0` eklemek gibi.

---

## 3. Şekillerden sonlu cisme

Yukarıdaki düzgün eğri *sezgiyi* anlatır. Ancak Zcash gerçek sayıları kullanmaz (Makale 1'de belirtildiği gibi, gerçek sayılar yuvarlanır ve büyüklük bilgisi sızdırır). Bunun yerine **sonlu cisim üzerinde bir eliptik eğri** kullanır: Aynı `y^2 = x^3 + ax + b` denklemi, ancak tüm aritmetik bir asal sayıya göre mod alınarak yapılır.

Böyle yaptığınızda güzel eğri, denklem mod `p` koşulunu sağlayan her `(x, y)` çifti için bir nokta olacak şekilde, **birbirinden kopuk noktalar saçılımına** dönüşür. Artık bir eğriye hiç benzemez. Ancak burada önemli bir nokta var:

> **Kiriş ve teğet kuralının cebiri kusursuz biçimde çalışmaya devam eder.** Geometrik olarak `P + Q`'i bulmak için kullanılan formüller, şimdi onu sonlu cisim aritmetiğiyle hesaplar. Noktalar, aynı `0` (sonsuzdaki nokta) ile bir grup oluşturmaya devam eder.

Bunu küçük ve bütünüyle doğrulanmış bir örnekle somutlaştıralım.

### Tam bir eğrinin kesin hesabı

Sonlu cisim `F_17` üzerinde `y^2 = x^3 + 2x + 2` alın. Geçerli tüm noktalar hesaplandığında **tam olarak 18 nokta ve sonsuzdaki nokta, toplamda 19 nokta** elde edilir. Bunlardan birkaçı:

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

Dikkat etmeniz gereken iki şey var:

- **18 sonlu noktanın hepsini ziyaret eder, sonra 19. adımda `O` noktasına ulaşır** ve ardından sonsuza dek tekrar eder. Başlangıç noktası `G` tüm grubu “üretir”; bu yüzden ona **üreteç** deriz.
- Bu, doğrulanmış bir gruptur: Örneğin `1G + 2G = (5,1) + (6,3) = (10,6)`, tam olarak `3G`'dir. Toplama işlemi, bir grubun gerektirdiği gibi kendi içinde tutarlıdır.

---

## 4. Arka kapı: Skaler çarpım

`1G, 2G, 3G, ...` tablosu her şeyin özüdür. Bir noktayı tekrar tekrar kendisiyle toplama işlemine **skaler çarpım** denir: `kG` noktası, “`G`'in kendisiyle `k` kez toplanması” anlamına gelir.

Şimdi sihir başlıyor. İki yönü ele alalım:

| Yön | Soru | Zorluk |
|---|---|---|
| **İleri** | `k` ve `G` verildiğinde `kG`'i hesaplayın | **Kolay.** Astronomik büyüklükteki `k` değerleri için bile *ikiye katla ve topla* adı verilen bir yöntemle birkaç yüz adımda sonuca ulaşılır |
| **Geri** | `G` ve `kG` verildiğinde `k`'i bulun | Gerçek bir kriptografik eğri üzerinde **fiilen imkânsız** |

Bu asimetri, 1. bölümde aradığımız **tek yönlü yoldur**. Geriye dönük problem (“Bu noktayı hangi `k` üretti?”) **Eliptik Eğri Ayrık Logaritma Problemi (ECDLP)** olarak adlandırılır. Zcash'in kullandığı eğrilerde bilinen hiçbir yöntem bu problemi evrenin ısı ölümü gerçekleşmeden çözemez.

![alt text](/content-images/image-12-86b9ace6cb.webp)

> Oyuncak `F_17` eğrimizde `k`'i tablodan okuyabilirsiniz, çünkü eğrinin yalnızca 19 noktası var. Gerçek eğrilerde yaklaşık `2^(255)` nokta bulunur. Tablodaki satır sayısı evrendeki atomların sayısından fazla olurdu; dolayısıyla “tablodan okumak” mümkün değildir. Oyuncak eğriyi öğretilebilir kılan küçük olmasıdır; aynı nedenle güvenli de değildir.

---

## 5. Anahtarlar nasıl doğar (getirisi)

Artık gerçek bir kriptografik anahtarı açıklamak için gereken her şeye sahibiz ve bu şaşırtıcı derecede basit:

> **`k` gizli bir sayı seçin. `kG` noktasını yayımlayın. Hepsi bu.**
> `k` **özel anahtarınızdır**. `kG` **açık anahtarınızdır**. Tek yönlü yol (ECDLP), hiç kimsenin `kG`'i geriye doğru izleyerek `k`'e ulaşamamasını sağlar.

Bu tek fikir, *açık anahtar sabit bir üreteçle çarpılmış gizli bir skalerdir*, Zcash'in harcama anahtarlarının, görüntüleme anahtarlarının ve adreslerinin temelidir. Tam anahtar ağacı bunun üzerine daha fazla yapı katmanı ekler, ancak her dal bu kökten büyür.

### Ek bilgi: Eğri noktaları neden kusursuz kriptografik taahhütler oluşturur?

Makale 0'daki “mühürlü zarfı” (kriptografik taahhüt) hatırlayın. İçeriğini **gizlemesi**, fakat **sahtesinin yapılmasının imkânsız olması** gerekiyordu. Eliptik eğriler bunu oluşturmanın temiz bir yolunu sunar. Sabit, herkese açık iki üreteç noktası `G` ve `H`'ı, gizli bir değer `v`'i ve rastgele bir körleme sayısı `r`'yi alın ve şu ifadeyi oluşturun:

```
Commitment  =  v.G  +  r.H
```

Bu, bir **Pedersen kriptografik taahhüttür** ve istediğimiz iki özelliğe de sahiptir:

- **Gizleme:** Rastgele `r` sonucu tüm eğriye yayar; böylece nokta `v` hakkında hiçbir şey açığa çıkarmaz.
- **Bağlayıcılık:** ECDLP, aynı noktayı veren *farklı* bir `(v, r)` bulmayı uygulanamaz hâle getirir; bu nedenle taahhüt ettiğiniz şeyi sonradan değiştiremezsiniz.

Daha sonra paha biçilmez olduğu anlaşılan bir ek özellik de vardır: Bu kriptografik taahhütler **toplanabilir**. `v_1` için verilen kriptografik taahhüt ile `v_2` için verilen kriptografik taahhüdün toplamı, `v_1 + v_2` için geçerli bir kriptografik taahhüttür. Bu “homomorfik” davranış, Zcash'in daha sonra herhangi bir miktarı açığa çıkarmadan bir işleme *giren* paranın *çıkan* paraya eşit olduğunu kanıtlamasını sağlar. Bunun faydasını Makale 6 civarında göreceğiz.

---

## 6. Zcash içinde bu konu

Somut ve doğrulanabilir izler var.

| Zcash tasarımı | Kullandığı eğriler | Rolü |
|---|---|---|
| **Sapling** (eski) | **BLS12-381** ve gömülü bir eğri olan **Jubjub** | BLS12-381 kanıt sistemini taşır; Jubjub, anahtar ve kriptografik taahhüt işlemlerinin sıfır bilgi kanıtının *içinde* ucuzca yapılabilmesi için BLS12-381'in skaler cismi üzerinde kurulur |
| **Orchard** (güncel) | **Pallas** ve **Vesta** (“Pasta” çevrimi) | Pallas, Orchard'in anahtarlarını ve kriptografik taahhütlerini taşır; Pallas/Vesta eşleşmesi, gelişmiş kanıtları verimli kılacak şekilde özel olarak düzenlenmiştir |

Bir eğrinin neden başka bir eğrinin cismi içine “gömüldüğü” ve iki eğriden oluşan bir *çevrimin* neden kullanışlı olduğu önemli ve gerçek konulardır; ancak bunlar kanıt sistemi makalelerinin konusu. Şimdilik çıkarılacak sonuç açık: **Her Zcash anahtarı bir üreteçle çarpılmış skalerdir ve her Zcash kriptografik taahhüdü**, bu adlandırılmış eğrilerden biri üzerindeki eğri noktalarının toplamıdır.

![alt text](/content-images/image-13-ffdd703c60.webp)

---

## 7. Dürüst bir açıklama

Okunabilirliği korumak için birkaç basitleştirme yaptık. **Kısa Weierstrass** biçimini (`y^2 = x^3 + ax + b`) kullandık; Zcash'in eğrileri genellikle verimlilik ve güvenlik için seçilen başka eşdeğer biçimlerde yazılır (Jubjub bir *bükülmüş Edwards* eğrisidir), ancak grup fikri aynıdır. Noktaların toplanması için kesin formülleri tanımlamadık (bunlar “üçüncü kesişim, sonra yansıtma” kuralının cebirsel karşılığıdır); ayrıca eğri mertebesi, kofaktörler ve “eşleşmeler” gibi kanıt sistemi makalelerinde önem kazanan ayrıntıları bir kenara bıraktık. Bunların hiçbiri sezgiyi değiştirmez; aksine onu keskinleştirir.

---

## 8. Özet

- Bir gizlilik sistemi **tek yönlü bir yola** ihtiyaç duyar: İleri yönde kolay, geri yönde uygulanamaz. Eliptik eğriler böyle bir yol sağlar.
- **Eliptik eğri**, `y^2 = x^3 + ax + b` koşulunu sağlayan noktalar kümesidir. Bu noktalar geometrik **kiriş ve teğet** kuralıyla **toplanabilir**; özel bir **sonsuzdaki nokta** ise sıfır görevi görür.
- **Sonlu cisim** üzerinde eğri nokta saçılımına dönüşür, ancak aynı toplama işlemi çalışmaya devam eder ve noktalar bir **grup** oluşturur. (Doğrulanmış örnek: `F_17` üzerinde `y^2 = x^3 + 2x + 2`'in 19 noktası vardır ve `G = (5,1)` bunların tümünü üretir.)
- **Skaler çarpım** `kG` kolayca hesaplanır, ancak tersine çevrilmesi uygulanamaz: **ECDLP**. Arka kapı budur.
- **Anahtarlar:** özel anahtar `k`, açık anahtar `kG`. **Kriptografik taahhütler:** Pedersen, gizleyen, bağlayan ve elverişli biçimde **toplanabilen** `v.G + r.H` ifadesini oluşturur.
- **Zcash** içinde Sapling, **BLS12-381 + Jubjub** eğrilerini; Orchard ise **Pallas/Vesta (Pasta)** eğrilerini kullanır. Her anahtar ve kriptografik taahhüt bu eğriler üzerinde yer alır.

---

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| **Elliptic curve** | `y^2 = x^3 + ax + b` koşulunu sağlayan, noktalar arasında özel bir “toplama” işlemi bulunan noktalar |
| **Point addition** | Kiriş ve teğet kuralı: İki noktadan geçen doğruyu çizin, üçüncü kesişim noktasını alın ve yansıtın |
| **Point at infinity (`O`)** | Eğrinin “sıfırı”; eklendiğinde hiçbir şeyi değiştirmez |
| **Generator (`G`)** | Katları zamanla tüm grubu kapsayan bir başlangıç noktası |
| **Scalar multiplication (`kG`)** | `G`'i kendisiyle `k` kez toplama; ileri yönde kolay, tersine çevirmesi zor |
| **ECDLP** | Güvenliğin temelini oluşturan, `kG`'ten `k`'i geri bulma zorluğu |
| **Pedersen commitment** | `v.G + r.H`; gizleyen, bağlayan ve toplanabilen mühürlü bir zarf |

---

## SSS

**Neden asal sayıya göre mod alınmış büyük sayılar yerine eğriler kullanılıyor?**
Her ikisi de tek yönlü bir yol sağlayabilir; ancak eliptik eğriler çok daha küçük anahtarlarla ve daha hızlı işlemlerle aynı güvenliği sağlar. Nokta aritmetiği de kriptografik taahhütler için idealdir.

**ECDLP'in zor olduğu kanıtlandı mı?**
İmkânsız olduğu *kanıtlanmış* değil; ancak onlarca yıllık yoğun çalışmaya rağmen iyi seçilmiş eğrilere yönelik verimli bir saldırı bulunamadı. Güvenlik, defalarca sınanmış bu varsayıma dayanır.

**Kuantum bilgisayar bunu kırabilir mi?**
Yeterince büyük bir kuantum bilgisayar, ECDLP'i kırabilir. Bu, sektör genelinde uzun vadeli olduğu bilinen bir kaygı ve etkin bir araştırma alanıdır; günümüzün eğrileri klasik bilgisayarlara karşı güvenlidir.

**Zcash neden birden fazla eğri kullanıyor?**
Farklı işler için. Bir eğri sıfır bilgi kanıt sistemini taşır; diğeri (ilk eğrinin cismine gömülü olan) kanıtın içindeki anahtar ve kriptografik taahhüt işlemlerini verimli kılar. Sonraki makaleler bu eşleşmenin neden önemli olduğunu açıklıyor.

---

### Sezginizi sınayın

3. bölümdeki doğrulanmış tabloyu kullanarak, oyuncak eğrimizde `9G + 10G` nedir? Bu yanıt `G` hakkında ne anlatır? *(Yanıt aşağıda.)*

<details><summary>Yanıt</summary>

`9 + 10 = 19`; ayrıca `19G = O`'in sonsuzdaki nokta olduğunu gördük. Dolayısıyla `9G + 10G = O`. Bu, `9G`'in **negatifinin** (toplamsal tersinin) `10G` olduğu anlamına gelir: “sıfır” noktası olan noktayı veren iki nokta. Bir eğride bir noktanın negatifi, x eksenine göre yansımasıdır. Gerçekten de `9G = (7,6)` ve `10G = (7,11)` aynı `x` değerine sahiptir ve `y` değerlerinin toplamı `17 = 0 (mod 17)` eder. Yapı tamamen tutarlıdır; “bir gruptur” ifadesinin garanti ettiği şey tam olarak budur.
</details>

---

### Sırada ne var?

**Makale 3 . Hashleme ve kriptografik taahhütler:** “sihirli mühürlü zarfı” gerektiği gibi açacağız. Artık eğri noktalarından kriptografik taahhüt oluşturmanın bir yolunu gördünüz. Sırada gizleme ve bağlayıcılığın gerçekte ne anlama geldiğini sormak, özet fonksiyonlarıyla tanışmak ve ikisini de her Zcash payment'in temelini oluşturan note kriptografik taahhütleriyle ilişkilendirmek var.

*[ZecHub](https://zechub.org) için Zcash İlk İlkelerden serisinin bir parçasıdır. CC BY-SA 4.0 lisansı altında sunulmuştur.*
