# Birleşik Adresler

> Size ödeme yapmanın birkaç yolunu içeren tek bir adres. Cüzdanınız ve gönderenin cüzdanı en uygun olanı otomatik olarak seçer.

## Özetle

- Bir Birleşik Adres (Unified Address, UA), korumalı ve şeffaf gibi birkaç alıcıyı tek bir dizgede bir araya getirir.
- Gönderenin cüzdanı, desteklediği en gizli alıcıyı seçer. Sıralama Orchard, ardından Sapling ve son olarak şeffaf şeklindedir.
- Bir UA en az bir korumalı alıcı içermelidir (ZIP 316, revizyon 0).
- Mainnet UA’ları `u1` ile başlar. ZIP için hazırlanan bir taslak revizyon bunu değiştirebilir; bu nedenle öneklere güveniyorsanız ZIP belgesini kontrol edin.

## Neden geliştirildi?

UA’lardan önce kullanıcıların şeffaf, Sapling ve Orchard adresleri arasında seçim yapması gerekiyordu ve gönderenlerin alıcının hangi havuzu kullandığını bilmesi gerekiyordu. UA bu seçimi ortadan kaldırır: Tek bir adres paylaşırsınız ve yeni alıcı türleri daha sonra yeni bir adres biçimi paylaşmanıza gerek kalmadan eklenebilir.

## ZIP 316 durumu

| Revizyon | Durum | Mainnet adres öneki |
|---|---|---|
| Revizyon 0 | Etkin | `u1` (HRP `u`) |
| Revizyon 1 | Geri çekildi | Kullanımda değil |
| Revizyon 2 | Taslak | Yalnızca korumalı adresler için `zu`, şeffaf alıcı içeren adresler için `tu` |

Revizyon 2 kabul edilmemiştir. Taslakta, bir `zu` adres şeffaf alıcı içeremez; bu sayede kullanıcılar bir adresin görünüşüne bakarak zincir üstünde bilgi sızdırıp sızdıramayacağını anlayabilir. Görüntüleme anahtarı önekleri de `uvf` ve `uvi` olarak değiştirilir. Kabul edilene kadar aşağıdaki tüm bilgiler revizyon 0’ı açıklar.

## Ironwood hakkında ne bilmeliyim?

ZIP 316 ayrı bir Ironwood alıcısı tanımlamaz. [ZODL kılavuzunun Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool) bölümüne göre, mevcut korumalı fonlarınızı taşıyana kadar Orchard içinde kalır ve adresleriniz değişmez. Bkz. [Ironwood](/zcash-tech/ironwood).

## Geliştiriciler için: UA nasıl yapılandırılır?
*Bu, hazır bir kod çözücü ya da kopyalayıp yapıştırabileceğiniz bir ödeme kitaplığı değil, bir öğrenme kılavuzudur. Birleşik Adresin nasıl yapılandırıldığını açıklayarak, bakımı yapılan kitaplıkların arka planda nasıl çalıştığını anlamanıza yardımcı olur. Gerçek fonları işleyen her türlü işlem için aşağıdaki [ZIP-316 belirtimine](https://zips.z.cash/zip-0316) ve bağlantıları verilen resmî uygulamalara başvurun.*

### Genel bakış

Bir Birleşik Adres (UA), bir veya daha fazla alıcı içeren tek bir adres dizgesidir: **Şeffaf**, **Sapling** veya **Orchard**. Ödeme yapan cüzdan, desteklediği en uygun alıcıyı seçer.

UA’yı, içinde etiketli birkaç kart bulunan mühürlü bir zarf gibi düşünün. Her kart size ulaşmanın farklı bir yolunu temsil eder. Bir adresi denetlemek için uygulamanın şunları yapması gerekir:

1. **Zarfı açın:** Metin dizgesini çözün.
2. **İçindekilerin karışıklığını giderin:** Koruyucu karıştırma işlemini (**F4Jumble**) geri alın.
3. **Her kartı okuyun:** Alıcıları tek tek çıkarın.
4. **Protokol kurallarını uygulayın:** Tür kodu aralığına göre girdileri yoksayın veya reddedin.

---

### “Sadece Bech32m kodunu çözmek” neden yeterli değil?

UA’lar Bech32m metin kodlamasını kullanır, ancak yalnızca Bech32m kodunu çözmek kullanılabilir alıcıları ortaya çıkarmaz.

ZIP-316, kodlamadan önce yükü **F4Jumble** kullanarak kasıtlı olarak karıştırır. ZIP, F4Jumble için iki hedef belirtir: ikinci ön görüntü saldırılarına karşı neredeyse tam direnç ve değiştirilemezlik. Uygulamada bu, önek ve sonek geçerli görünmeye devam ederken bir adresin bir bölümünü değiştirmenin uygulanabilir olmadığı anlamına gelir.

> **Temel kural:** Değiştirilebilirliğe karşı koruma, yalnızca uygulamanız kod çözme ve doğrulama işlem hattının tamamını yürütürse işe yarar. Kısmi kod çözme, tüm riski korurken güvenliği ortadan kaldırır.

---

### Kod çözme işlem hattı: adım adım

### 1. adım: Bech32m kodunu çözün ve ağı kontrol edin
- **İnsan tarafından okunabilir bölüm (HRP):** `u` mainnet’i, `utest` ise testnet’i belirtir. *(Mainnet UA’ları `u1` ile başlar; burada `1` Bech32 ayırıcısıdır. Bu, ZIP için revizyon 0’dır; taslak revizyon 2 farklı önekler kullanır.)*
- **Uzunluk sınırı:** Standart Bech32m, 90 karakterlik bir sınır uygular. UA’lar genellikle bu sınırı aşar; bu nedenle kod çözücüde standart uzunluk denetimleri devre dışı bırakılmalıdır.
- 5 bitlik Bech32m sözcüklerini standart 8 bitlik baytlara dönüştürün.

### 2. adım: F4Jumble işlemini tersine çevirin
F4Jumble, BLAKE2b üzerine kurulu 4 turlu bir Feistel ağıdır:
- **Sol yarının uzunluğu:** `min(64, floor(length / 2))` bayt. 64 baytlık üst sınır, BLAKE2b’nin maksimum çıktı boyutuna karşılık gelir. Sağ yarı, yükün geri kalanını içerir.
- **Özet işlevleri:** Sabit kişiselleştirme etiketleri (`UA_F4Jumble_G` ve `UA_F4Jumble_H`) kullanılarak G ve H sırayla uygulanır.
- **Tur sıralaması:** İleri yöndeki kodlama G(0) → H(0) → G(1) → H(1) sırasıyla çalışır. Ters yönde çalıştırma (karıştırmayı geri alma) H(1) → G(1) → H(0) → G(0) sırasını izler.
- **Aralık denetimi:** ZIP-316 yük boyutu sınırlarının dışındaki girdileri reddedin.

### 3. adım: Dolguyu kaldırın ve HRP’yi doğrulayın
Karıştırmadan önce kodlayıcı, HRP’yi sıfırlarla doldurarak 16 bayt ekler.
- Karıştırmayı geri aldıktan sonra son 16 baytı kaldırın.
- Gömülü HRP’nin beklenen ağla (`u` veya `utest`) eşleştiğini doğrulayın. Bu, testnet adreslerinin yanlışlıkla mainnet’te kabul edilmesini önler.

### 4. adım: Alıcıları çıkarın
Yükün geri kalanı, tür kodu ve uzunluğu kompakt boyutlu tamsayılar olarak (küçük değerler için tek bayt) kaydedilen `(typecode, length, content)` girdilerden oluşur. Bilinen alıcı türü kodları:

| Tür kodu | Alıcı türü       | İçerik uzunluğu |
| :------- | :------------------ | :------------- |
| `0x00`   | Şeffaf (P2PKH) | 20 bayt       |
| `0x01`   | Şeffaf (P2SH)  | 20 bayt       |
| `0x02`   | Sapling             | 43 bayt       |
| `0x03`   | Orchard             | 43 bayt       |

Bunlara ek olarak ZIP-316, ileriye dönük uyumluluk için iki aralık daha ayırır:

- **`0xC0`–`0xDF` (anlaşılması ZORUNLU OLMAYAN meta veriler):** Tüketiciler bu aralıktaki tanımadıkları meta veri öğelerini yoksaymalıdır.
- **`0xE0` ve `0xE1` (atanmış, anlaşılması ZORUNLU meta veri süre sonu bilgileri):** Mevcut ZIP-316 kayıt defteri bunları adresin süre sonu yüksekliği ve zamanı için ayırır. Tüketiciler bu öğeleri anlamalı, aksi hâlde adresi reddetmelidir.
- **`0xE2`–`0xFC` (atanmamış, anlaşılması ZORUNLU meta veriler):** Tüketiciler bu aralıkta tanımadıkları bir öğeyle karşılaşırsa adresi reddetmelidir.

Bilinen alıcı türlerinde kodlanmış uzunluğun, tür için belirtilen içerik uzunluğuyla eşleştiğini doğrulayın. Meta veri öğelerinde içerik uzunluğunu belirlemek için kodlanmış kompakt boyutlu uzunluğu kullanın. Kesilmiş girdileri veya sondaki ek baytları reddedin.

**Tercih edilen alıcı sıralaması.** Bir adres başarıyla ayrıştırıldıktan sonra cüzdan veya ödeme aracı en uygun alıcıyı şu sırayla seçmelidir: Orchard, ardından Sapling ve son olarak şeffaf.

---

### Zorunlu ZIP-316 reddetme kuralları

**Bir adresin başarıyla kodunun çözülmesi, onun geçerli olduğu anlamına gelmez.** Resmî Zcash cüzdanları, aşağıdaki kuralları ihlal eden adresleri kesinlikle reddeder. Ödeme hatalarını önlemek için web araçları da bu adresleri reddetmelidir:

- **Korumalı alıcıların eksik olması:** Adres en az bir Sapling veya Orchard alıcısı içermelidir. Yalnızca şeffaf alıcılar içeren bir UA, ZIP-316 kapsamında geçersizdir.
- **Yinelenen tür kodları:** Her alıcı türü en fazla bir kez görünebilir.
- **Sıralanmamış tür kodları:** Alıcılar, tür kodları kesin artan sırada olacak şekilde görünmelidir.
- **Çakışan şeffaf alıcılar:** Bir UA, P2PKH veya P2SH taşıyabilir; ancak **ikisini birden asla taşıyamaz**.
- **Hatalı girdiler veya dolgu:** Ağ öneklerinin eşleşmemesi, yüklerin kesilmiş olması ya da uzunlukların uyuşmaması derhâl reddetmeye yol açmalıdır.
- **Tanınmayan tür kodları:** Tüketiciler, tanınmayan öğeleri yoksaymalıdır. Bunun tek istisnası, tanınmadığında reddedilmesi gereken anlaşılması ZORUNLU meta veri aralığındaki (`0xE0`–`0xFC`) öğelerdir. Mevcut kayıt defterinde `0xE0` ve `0xE1` atanmış süre sonu türleri, `0xE2`–`0xFC` ise atanmamış türlerdir. Ayrıca, Sapling veya Orchard alıcısı bulundurma zorunluluğu da dâhil olmak üzere, yukarıdaki zorunlu geçerlilik kurallarını karşılamayan tüm adresleri reddedin.

---

### Geliştiriciler için en iyi uygulamalar

- **Ham dizgeleri değil, ayrıştırılmış alıcıları karşılaştırın.** Eşitliği denetlemeden önce adreslerin kodunu çözün.
- **Fonları işleyen her türlü işlemde bakımı yapılan kitaplıkları kullanın.** Resmî Rust crate’lerini (`zcash_address` gibi) WebAssembly için derleyin; özel JavaScript kod çözücüler kullanıma sunmayın.
- **Elle yazılmış ayrıştırıcılara karşı dikkatli olun.** Öğrenmek için bir ayrıştırıcı yazarsanız, ona herhangi bir konuda güvenmeden önce bunu bir çalışma projesi olarak ele alın ve aşağıdaki resmî test vektörleriyle sınayın.

---

### Resmî belirtimler ve referans uygulamaları

- **[ZIP-316: Birleşik Adresler ve Görüntüleme Anahtarları](https://zips.z.cash/zip-0316)**
- **[zcash_address crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[f4jumble crate (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Resmî test vektörleri:**
  - [F4Jumble test vektörleri](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Birleşik Adres test vektörleri](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---

## Sık sorulan sorular

<FaqItem q="Ironwood sonrasında yeni bir adrese ihtiyacım var mı?">

Hayır. ZODL, mevcut adreslerin değişmediğini belirtir.

</FaqItem>

<FaqItem q="Bir UA yalnızca şeffaf bir alıcı içerebilir mi?">

Revizyon 0 kapsamında hayır. En az bir Sapling veya Orchard alıcısı içermelidir ve yalnızca şeffaf alıcılar içeren bir UA geçersizdir.

</FaqItem>

<FaqItem q="Revizyon 2 kabul edilirse u1 adresim çalışmayı durdurur mu?">

ZIP bu konuda bir şey söylemiyor. Revizyon 2 bir taslaktır; dolayısıyla henüz hiçbir şey değişmedi. ZIP ve cüzdanınızın sürüm notlarını takip edin.

</FaqItem>

<FaqItem q="Bir UA’nın kodunu sıradan bir Bech32m kod çözücüyle çözebilir miyim?">

Hayır. Yük, kodlamadan önce F4Jumble ile karıştırılır; bu nedenle ZIP 316 işlem hattının tamamına ihtiyacınız vardır. Fonları işleyen her türlü işlemde bakımı yapılan bir kitaplık kullanın.

</FaqItem>

---

## Terimler sözlüğü

| Terim | Anlamı |
| :----------------------- | :-------------------------------------------------------------------- |
| **Birleşik Adres (UA)** | Birden fazla alıcı havuzunu bir araya getiren tek bir adres dizgesi. |
| **Alıcı** | Belirli bir ödeme hedefi türü (şeffaf, Sapling veya Orchard). |
| **Bech32m** | UA dizgeleri için kullanılan metin kodlama şeması. |
| **HRP** | İnsan tarafından okunabilir bölüm veya ağ öneki (`u` ya da `utest`). |
| **F4Jumble** | Adres bütünlüğünü sağlayan tersine çevrilebilir gizleme algoritması. |
| **Tür kodu** | Yükteki her girdide alıcı türünü tanımlayan sayı. |
| **Değiştirilebilirlik** | Adres baytlarının tespit edilmeden yetkisiz biçimde değiştirilmesi. |

Ayrıca bkz.: [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Bir blok gezgini Zcash üzerinde neleri görebilir](/zcash-tech/what-a-block-explorer-can-see)
