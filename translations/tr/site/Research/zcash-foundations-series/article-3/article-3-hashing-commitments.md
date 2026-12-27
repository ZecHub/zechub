# Hashing ve Taahhütler: Sihirli Mühürlü Zarf
##### [Annkkitaaa](https://github.com/Annkkitaaa) tarafından yapılan özgün araştırma

![alt text](/content-images/image-15-0c16784b27.webp)

### Bir sırrı herkesin önünde kilitlemek ve onun hakkında asla yalan söyleyememek

> **Seri:** *Zcash İlk İlkelerden* . **Makale 3 . Hashing ve Taahhütler**
> **Hedef kitle:** Yeni başlayanlar. [1. Makale (sonlu cisimler)](../article-1/article-1-finite-fields) ve [2. Makale (eliptik eğriler)](../article-2/article-2-elliptic-curves) üzerine inşa ediyoruz, ancak temel sezgi kendi başına da anlaşılabilir.
> **Bu makalenin sonunda:** Hash işlevlerini, “”gizleme”” ve “”bağlama”” kavramlarının gerçekte ne anlama geldiğini ve Zcash'ın her özel ödemenin temelini oluşturan note taahhütlerini nasıl kurduğunu açıkça anlayacaksınız.

[0. Makale](../article-0/article-0-shielded-transaction)'de, herkese açık bir panoya iliştirebileceğiniz, içindekileri gizlerken zarfın var olduğunu kanıtlayan ve sonradan asla değiştiremeyeceğiniz bir şey olan “”sihirli mühürlü zarfı”” anlatmıştık. Böyle bir şeyin nasıl mümkün olduğunu açıklayacağımıza söz vermiştik. İşte o makale. İki bileşene ihtiyacımız var: **hash işlevleri** ve **kriptografik taahhütler**.

---

## 1. Neden önemsemelisiniz?

Bir seçimin sonucunu tahmin ettiğinizi ve bunu önceden bildiğinizi sonradan kanıtlamak istediğinizi düşünün. Tahmininizi öylece duyuramazsınız (bu insanları etkiler ya da tahmininizi değiştirdiğiniz yönünde suçlamalara yol açar). Tahmini tamamen gizli de tutamazsınız (o zaman sonradan hiçbir şeyi kanıtlayamazsınız).

İstediğiniz şey, **bir değeri şimdi herkesin önünde kilitlemenizi sağlayan ve şu koşulları karşılayan bir yol:**

- kimse neyi kilitlediğinizi anlayamaz (şimdilik sır olarak kalır) ve
- daha sonra açıkladığınızda, **değerin ne olduğu hakkında yalan söyleyemezsiniz.**

“”Şimdi kilitle, sonra açıkla, yalan söyleme”” aracı **kriptografik taahhüt** olarak adlandırılır ve Zcash'ın her yerinde kullanılır. Bir note'un değeri ve sahibi, note oluşturulduğu anda bir kriptografik taahhüde kilitlenir. Kriptografik taahhüt oluşturmak için önce temel yapı taşlarına, yani hash işlevine ihtiyacımız var.

---

## 2. Sezgi: verilerin parmak izi

Bir **hash işlevi**, ister tek bir harf ister koca bir kütüphane olsun, her türlü veriyi alır ve **özet** ya da **hash** adı verilen kısa, sabit boyutlu bir diziye sıkıştırır. Bunu **verilerin parmak izi** gibi düşünebilirsiniz.

![alt text](/content-images/image-16-52fdf62c87.webp)

İyi bir kriptografik parmak izinin dört özelliği vardır. Bunları denklem olarak değil, sezgisel kavramlar olarak düşünün:

| Özellik | Basit açıklama | Neden önemli |
|---|---|---|
| **Deterministik** | Aynı girdi her zaman aynı parmak izini verir | Bir parmak izini istediğiniz zaman yeniden kontrol edebilirsiniz |
| **Hızlı hesaplanır** | Parmak izini hesaplamak hızlıdır | Her yerde kullanmak pratiktir |
| **Tek yönlü (ön görüntüye dayanıklı)** | Bir parmak izinden yola çıkarak onu oluşturan girdiyi bulamazsınız | Özgün verileri gizler |
| **Çakışmaya dayanıklı** | Aynı parmak izini veren iki farklı girdi bulamazsınız | Kimse eşleşme sahteciliği yapamaz |

Parmak izlerini neredeyse sihirli hissettiren bir özellik daha var:

### Çığ etkisi (doğrulanmış)

Girdiyi en ufak miktarda değiştirin; parmak izi eski hâline hiç benzemeden *tamamen* değişir. İşte yalnızca tek karakteri farklı iki mesajın SHA-256 parmak izleri:

```
H("Pay Bob 5 ZEC") = 6e2dc1a954c70cc865f18ea8cb70b7b56eeaf6ca42b380824a55d65dc342f34b
H("Pay Bob 6 ZEC") = 76abc346d8d3053f76a9ae18b617af71f02729a73ec6a51732d2d94934e4217f
```

64 onaltılık basamaktan **59'u farklıdır.** Girdide tek karakter değişir, çıkan parmak izi ise tamamen ilgisiz olur. Bu nedenle girdiyi hedef parmak izine yaklaştıracak biçimde değiştiremezsiniz: izleyebileceğiniz bir “”yaklaşıyor / uzaklaşıyor”” sinyali yoktur.

---

## 3. Parmak izinden kriptografik taahhüde

İlk bakışta cazip görünen ama işe yaramayan bir fikir var: gizli bir `v` değerine ilişkin taahhütte bulunmak için onun parmak izini `H(v)` yayımlamanız yeterli olsun.

Bu yöntem sizi güzelce *bağlar* (sonradan farklı bir `v` olduğunu iddia edemezsiniz, çünkü bunun için bir çakışma bulmanız gerekir). Ancak **gizlemeyi başaramaz.** Olası değerlerin kümesi küçükse saldırgan her adayı hash'leyip sonuçları karşılaştırabilir. “”Evet”” veya “”hayır”” değerine ilişkin taahhütte mi bulunuyorsunuz? Her ikisini de hash'ler ve hangisini seçtiğinizi anında öğrenir. Az önce dostumuz olan determinizm, şimdi sırrı açığa çıkarıyor.

Çözüm tek kelime: **rastgelelik.**

> **Kriptografik taahhüt, değerinizin taze bir rastgele sayıyla karıştırılmış parmak izidir:**
> `commitment = H(v, r)`; burada `r` gizli, rastgele bir “”körleme”” değeridir.

Artık aynı `v` her seferinde farklı görünen bir kriptografik taahhüt üretir, çünkü `r` farklıdır. İstediğimiz iki özellik de sonunda sağlanır:

![alt text](/content-images/image-17-3ec4617665.webp)

Kriptografik taahhüdü daha sonra **açmak** (açıklamak) için `v` ve `r` yayımlarsınız; herkes `H(v, r)` değerini yeniden hesaplayıp eşleştiğini kontrol eder. Artık geri dönemezsiniz. Makale 0'daki sihirli mühürlü zarf işte böyle gerçeğe dönüşür.

> **Aklınızda hep tutmanız gereken iki çıkarım:** *bağlama*, hash'in çakışmaya dayanıklı olmasından gelir; *gizleme* ise rastgele körleme faktörü `r` sayesinde sağlanır.

---

## 4. Zarfı oluşturmanın iki yolu

İki yaygın yöntem vardır ve Zcash ikisini de kullanır.

| | **Hash tabanlı kriptografik taahhüt** | **Pedersen kriptografik taahhüt** (Makale 2'den) |
|---|---|---|
| Yöntem | `H(v, r)` | `v.G + r.H` (bir eğri üzerindeki noktalar) |
| Gizlemeyi sağlayan | rastgele `r` | rastgele `r` |
| Bağlamayı sağlayan | çakışmaya dayanıklılık | eliptik eğri tuzak kapısı (ECDLP) |
| Özel gücü | basit ve hızlı | kriptografik taahhütler **toplanır** (homomorfik) |

Son satır, Pedersen kriptografik taahhütlerin Zcash içinde neden bu kadar önemli olduğunu açıklar. `commit(v_1) + commit(v_2)` geçerli bir `commit(v_1 + v_2)` olduğundan, protokol daha sonra kriptografik taahhütleri toplayarak **giren paranın çıkan paraya eşit** olduğunu tek bir miktarı bile açığa çıkarmadan kanıtlayabilir. Bu bilgiyi Makale 6 için biriktiriyoruz.

---

## 5. Zcash yapısının tamamını şekillendiren incelik: sıfır bilgiye elverişli hashing

Çoğu giriş yazısının gözden kaçırdığı ve “”matematiğin mühendislikle buluştuğu”” noktayı vurgulayan bir içgörü var.

SHA-256, gündelik bilgi işlem için mükemmel bir parmak izi yöntemidir. Ancak Zcash yalnızca hash'leri *hesaplamaz*; bir sıfır bilgi kanıtının içinde hash'in doğru hesaplandığını **kanıtlaması** gerekir (bunun nedenini Makale 5 açıklar). Sorun şu: sıfır bilgi kanıtı **sonlu cisim aritmetiği** (Makale 1) dilinde çalışırken SHA-256, bit işlemlerinden (kaydırmalar, AND'ler, XOR'lar) oluşur. Tüm bu bit işlemlerini cisim aritmetiğiyle ifade etmek son derece maliyetlidir; bu da kanıtları devasa ve yavaş hâle getirir.

Bu nedenle Zcash kriptografları, iç yapıları *zaten* cisim aritmetiğinden oluşan ve kanıtlanmaları ucuz hash işlevleri tasarladı:

![alt text](/content-images/image-18-89ade807ad.webp)

“”Kanıtlamanın ucuz olması gerekir”” şeklindeki tek bir mühendislik baskısı, Zcash'ın her yerde SHA-256'yı kullanmak yerine özel hash işlevleri icat edip benimsemesinin nedenidir.

---

## 6. Bunun Zcash içindeki yeri

Zcash tasarımlarında işlerine uygun farklı hash'ler kullandı:

| Tasarım | Kullanılan hash'ler | Kullanım yeri |
|---|---|---|
| **Sprout** (en eski) | **SHA-256** | Note kriptografik taahhütleri ve ağaç |
| **Sapling** | **Pedersen hash'leri** ve **BLAKE2** | Note kriptografik taahhütleri ve Merkle ağacı için Pedersen; anahtar türetme ve nullifier'lar için BLAKE2 |
| **Orchard** (güncel) | **Sinsemilla** ve **Poseidon** | Note kriptografik taahhütleri ve Merkle ağacı için Sinsemilla; nullifier için Poseidon. Hepsi aritmetik devreler için tasarlanmıştır |

Bilmeniz gereken adlar **Pedersen** ve **Sinsemilla**'dır (eğri noktalarından oluşturulan, kriptografik taahhüt türünde hash'lerdir; böylece “”toplanma”” özelliğini devralır ve ucuza kanıtlanırlar). Bir de **Poseidon** vardır (sıfır bilgi devreleri için özel olarak tasarlanmış bir cisim aritmetiği hash'i). Makale 0'da note'un içeriğinin bir kriptografik taahhüde mühürlendiği söylendiğinde, mühürleme işlemini yapan mekanizma *işte budur*.

Böylece Makale 0'dan kalan “”mühürlü bir zarf içindekileri nasıl gizleyebilir ama sahtesinin yapılmasını imkânsız kılabilir?”” sorusu yanıtlanmış oldu: **gizleme rastgele bir körleme faktöründen, bağlama ise çakışmaya dayanıklılıktan veya eğri tuzak kapısından gelir.**

---

## 7. Açık bir sorumluluk reddi

Anlaşılır kılmak için basitleştirdik. Gerçek kriptografik taahhüt şemaları `v` ve `r` değerlerinin nasıl kodlandığını ve hangi üreteçlerin kullanıldığını tam olarak belirtir; “”gizleme”” ve “”bağlama”” özelliklerinin her birinin (mükemmel ve hesaplamalı) türleri vardır ve kesin güvenlik tanımları bulunur; ayrıca Pedersen, Sinsemilla veya Poseidon'un iç işleyişini göstermedik. Bunların hiçbiri sezgiyi değiştirmez: kriptografik taahhüt, şimdi gizleyen ve sonsuza dek bağlayan, rastgelelik eklenmiş bir parmak izidir. Protokol makalesinde gerektiğinde ayrıntılara geri döneceğiz.

---

## 8. Özet

- **Hash işlevi**, **verilerin parmak izidir**: deterministik, hızlı hesaplanan, tek yönlü, çakışmaya dayanıklı ve **çığ etkisine** sahiptir (girdide tek bit değişir, çıkan parmak izi tamamen farklı olur).
- **Kriptografik taahhüt**, bir **değeri şimdi herkesin önünde kilitleyip sonradan yalan söyleyemeden açıklamanızı** sağlar.
- Yalın bir parmak izini `H(v)` yayımlamak bağlar ama **gizlemez**. Rastgele bir körleme faktörü, `H(v, r)`, eklemek sorunu çözer: **gizlemeyi `r`, bağlamayı çakışmaya dayanıklılık sağlar.**
- Zcash hem **hash tabanlı** hem de **Pedersen** kriptografik taahhütleri kullanır; Pedersen kriptografik taahhütler ayrıca **toplanır**. Makale 6, bu özellikten yararlanarak değer dengesini gizli biçimde kanıtlayacak.
- Hash'lerin sıfır bilgi kanıtlarının içinde **kanıtlanması** gerektiğinden, Zcash her yerde SHA-256 kullanmak yerine cisim aritmetiğiyle oluşturulmuş **sıfır bilgiye elverişli** hash'ler kullanır (**Pedersen**, **Sinsemilla**, **Poseidon**).

---

## Sözlük

| Terim | Basit açıklama |
|---|---|
| **Hash function** | Her tür veriyi kısa, sabit boyutlu bir parmak izine (özete) sıkıştırır |
| **Digest** | Bir hash işlevinin ürettiği parmak izi |
| **Preimage resistance** | Özeti tersine çevirip girdisine ulaşmak mümkün değildir (tek yönlüdür) |
| **Collision resistance** | Aynı özeti veren iki girdi bulmak mümkün değildir |
| **Avalanche effect** | Girdideki çok küçük bir değişiklik özeti tamamen değiştirir |
| **Commitment** | Bir değeri şimdi kilitleyin, sonra açıklayın; hakkında yalan söyleyemezsiniz |
| **Blinding factor (`r`)** | Kriptografik taahhüdü gizli kılan taze rastgele sayı |
| **ZK-friendly hash** | Kanıtlanması ucuz olsun diye cisim aritmetiğiyle oluşturulan bir hash |

---

## SSS

**Değere kriptografik taahhütte bulunmak yerine neden şifrelemiyoruz?**
Şifreleme, *daha sonra çözebileceğiniz bir sırrı korumakla* ilgilidir. Kriptografik taahhüt ise *bağlamayla*, yani yanıtınızı sonradan değiştiremeyeceğiniz garantisiyle ilgilidir. Amaçları farklıdır.

**Kriptografik taahhütler değeri gizliyorsa kuralları nasıl denetleyebiliriz?**
Bu, sıfır bilgi kanıtlarının görevidir (Makale 5): Gizli değeri açığa çıkarmadan kurallara uyduğunu kanıtlarlar.

**Zcash bazı yerlerde SHA-256 kullanmadığına göre SHA-256 bozulmuş mu?**
Hayır. SHA-256 sorunsuzdur ve Zcash hâlâ kullanır. Sorun yalnızca bir devrenin içinde *kanıtlamanın* pahalı olmasıdır; sıfır bilgiye elverişli hash'ler de bu özel amaçla kullanılır.

**Rastgele `r` nereden gelir ve onu kim saklar?**
Note oluşturulduğunda taze olarak üretilir ve note'un sahibi tarafından bilinir. Her note'u benzersiz ve özel kılan etkenlerden biridir.

---

### Sezginizi sınayın

Seçim tahmininiz için `H(v, r)` değerini belirleyip yayımlıyorsunuz. Bir arkadaşınız, işi basitleştirmek için yalnızca `H(v)` yayımlamanız gerektiğinde ısrar ediyor. Olası yalnızca iki sonuç varsa bunun neden kötü bir fikir olduğunu tek cümleyle açıklayın. *(Yanıt aşağıda.)*

<details><summary>Yanıt</summary>

Yalnızca iki sonuç varsa arkadaşınız `H("win")` ve `H("lose")` değerlerini kolayca hesaplayıp yayımladığınız özetle karşılaştırabilir ve tahmininizi anında öğrenebilir. Yalın hash bağlar ama gizlemez; rastgele `r` ise bu dene ve kontrol et saldırısını önler.
</details>

---

### Sırada ne var

**Makale 4 . Merkle ağaçları:** artık milyonlarca kriptografik taahhüt birikiyor. Makale 4, Zcash'ın bunları nasıl tek bir ağaçta topladığını, küçücük kök parmak izinin tüm geçmişi nasıl temsil ettiğini ve hangisi olduğunu açıklamadan note'unuzun bu ağaçta bulunduğunu nasıl kanıtlayabileceğinizi gösteriyor. Makale 0'daki “”herkese açık pano””nun gerçek biçimi budur.

*[ZecHub](https://zechub.org) için Zcash İlk İlkelerden serisinin bir parçasıdır. CC BY-SA 4.0 lisansıyla kullanıma sunulmuştur.*
