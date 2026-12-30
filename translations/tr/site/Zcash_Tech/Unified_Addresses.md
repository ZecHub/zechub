[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Birleşik adres (Unified Address; ZIP 316) doğrulaması

## Kısaca

- Birleşik adres (UA), bir veya daha fazla alıcı (receiver) taşıyan tek bir dizgedir: şeffaf (transparent), Sapling veya Orchard.
- Kod çözme dört adımdan oluşur: Bech32m, F4Jumble işlemini tersine çevirme, dolgu denetimi ve alıcıları ayrıştırma.
- Kodu çözülebilen bir adres yine de geçersiz olabilir. ZIP 316, her tüketicinin uygulaması gereken kuralları listeler.
- `u1` ile başlayan adresler, Etkin olan Revision 0 of ZIP 316'yı izler. Revision 2, `zu` ve `tu` öneklerini ekler ve Aralık 2026 itibarıyla hâlâ Taslak durumundadır.
- Ironwood alıcı türü yoktur. NU6.3'ten bu yana cüzdanlar, Orchard alıcısına yapılan ödemeleri Ironwood havuzuna gönderir.

## Temel Açıklama

Bu bir öğrenme rehberidir. Kod çözücü veya ödeme kütüphanesi içermez. Gerçek fonları yöneten her şey için [ZIP 316](https://zips.z.cash/zip-0316) belgesini izleyin ve aşağıda bağlantıları verilen bakımı sürdürülen uygulamaları kullanın.

### Bech32m kodunu çözmek neden yeterli değildir

Bir UA, Bech32m biçiminde yazılır ancak içindeki baytlar karıştırılmıştır. Kodlamadan önce ZIP 316, yükün tamamına F4Jumble adı verilen tersine çevrilebilir bir dönüşüm uygular. Yükte yapılan herhangi bir değişiklik onun tamamını etkiler.

Bu işlem iki saldırıya karşı koruma sağlar. İlkinde saldırgan, ilk ve son karakterleri sizinkilerle eşleşen bir adres oluşturur. İkincisinde saldırgan, adresinizi hâlâ kodu çözülebilecek ancak korumalı alıcısını kaybedecek şekilde değiştirir. F4Jumble, her iki saldırının maliyetini de çok daha fazla artırır.

Koruma, yalnızca yazılımınız tüm kod çözme adımlarını ve denetimlerini çalıştırırsa işe yarar.

### 1. adım: Bech32m kodunu çözün ve ağı denetleyin

- İnsan tarafından okunabilir bölümü (HRP), son `1` öncesindeki metni okuyun. Revision 0 için bu bölüm Mainnet'te `u`, Testnet'te ise `utest` olur. Mainnet adresleri `u1` ile başlar.
- Bech32m sağlama toplamını doğrulayın. Sağlama toplamı yalnızca Bech32 olarak geçerliyse dizgeleri reddedin.
- Büyük ve küçük harfleri bir arada kullanan dizgeleri reddedin.
- UA'lar genellikle daha uzun olduğundan, özgün Bech32 standardındaki 90 karakter sınırını devre dışı bırakın.
- 5 bitlik değerleri 8 bitlik baytlara dönüştürün. Artan bitlerin tümü sıfır olmalı ve sayıları en fazla dört olmalıdır.

### 2. adım: F4Jumble işlemini tersine çevirin

F4Jumble, BLAKE2b karma işlevini kullanan, 4 turlu bir Feistel yapısıdır.

- **Girdi uzunluğu:** ZIP 316, 38 ile 4.194.368 bayt arasını kabul eder. Revision 0, başlangıçta alt sınırı 48 bayt olarak belirlemiştir; Revision 0 adresi için iki alt sınır da kabul edilir.
- **Bölme:** Sol kısım `min(64, floor(length / 2))` bayttır; geri kalanı sağ kısmı oluşturur.
- **Karma işlevleri:** G ve H, `UA_F4Jumble_G` ve `UA_F4Jumble_H` kişiselleştirme öneklerini kullanır; bunları tur numarası ve G için bir blok sayacı izler.
- **Sıralama:** Kodlama G(0), H(0), G(1), H(1) sırasıyla çalışır. Kod çözme ise H(1), G(1), H(0), G(0) sırasıyla çalışır.

### 3. adım: Dolguyu denetleyin ve kaldırın

Kodlayıcı, karıştırmadan önce sona 16 bayt ekler: küçük harfli ASCII biçimindeki HRP, sıfır baytlarıyla doldurulur.

- Son 16 baytı, 1. adımdaki HRP için beklediğiniz dolguyla karşılaştırın.
- Eşleşmiyorsa adresi reddedin; eşleşiyorsa dolguyu kaldırın.

### 4. adım: Öğeleri ayrıştırın

Geriye kalan baytlar, `(typecode, length, content)` öğelerinin listesidir. Tür kodu ve uzunluk, küçük değerler için bir bayt kullanan compactSize tamsayılarıdır. Her ikisi de en fazla `0x2000000` olmalıdır. Daha büyük değerleri reddedin.

| Tür kodu | Alıcı | İçerik uzunluğu |
|---|---|---|
| `0x00` | Şeffaf (P2PKH) | 20 bayt |
| `0x01` | Şeffaf (P2SH) | 20 bayt |
| `0x02` | Sapling | 43 bayt |
| `0x03` | Orchard | 43 bayt |

Bilinen her alıcının uzunluğunun tabloyla eşleştiğini denetleyin. Kesilmiş öğeleri ve sondaki fazla baytları reddedin.

### Hangi alıcıya ödeme yapılmalı

Gönderen, desteklediği en çok tercih edilen alıcı türünü kullanmalıdır: önce Orchard, ardından Sapling, sonra da şeffaf. ZIP 316, kullanıcıların katılmayı seçtikleri deneyler dışında bu sırayı değiştirmelerine izin vermez.

İki ağ yükseltmesi (network upgrade) sonrasında ne olacağını etkiler:

- **NU6.3 (28 Temmuz 2026).** Harici bir Orchard alıcısına yapılan ödeme Ironwood havuzuna gitmelidir ([ZIP 326](https://zips.z.cash/zip-0326)). Adres biçimi değişmemiştir.
- **NU8 (17 Aralık 2026).** Sapling havuzuna artık yeni değer giremez; bu nedenle cüzdanlar Sapling çıktısını yalnızca Sapling notelardan finanse edebilir. Cüzdanlar ayrıca yeni UA'lara Sapling alıcıları eklemeyi bırakmalıdır ([ZIP 219](https://zips.z.cash/zip-0219)).

### `u1` adresleri için reddetme kuralları

Aşağıdakilerden herhangi biri geçerliyse adresin tamamını reddedin:

- **Korumalı alıcı yok.** Revision 0 adresinde en az bir Sapling veya Orchard alıcı bulunmalıdır. Tanınmayan bir öğe bu koşulu karşılamaz.
- **Yinelenen tür kodları.** Her tür kodu yalnızca bir kez görünebilir.
- **Yanlış sıralama.** Öğeler, tür kodları artan sırada olacak şekilde sıralanmalıdır.
- **İki şeffaf alıcı.** Bir adres P2PKH veya P2SH içerebilir, ancak ikisini birden içeremez.
- **Geçersiz içerik.** Tanınan her alıcı, kendi kodlama kurallarına göre geçerli olmalıdır.
- **Hatalı yapı.** Bu kapsama yanlış dolgu, yanlış uzunluk, kesilmiş öğeler ve sondaki fazla baytlar girer.
- **Anlaşılması ZORUNLU tür kodu.** `0xE0` ile `0xFC` arasındaki öğelere, yazılımınız ne anlama geldiklerini bilse bile Revision 0 adresinde izin verilmez.

Tanınmayan diğer öğeleri yok sayın. Bu kural, eski cüzdanların yeni alıcı türleri içeren adresleri okuyabilmesini sağlar.

### Üstveri öğeleri

`0xC0` ile `0xFC` arasındaki tür kodları, alıcı olmayan bilgileri ifade eden üstveriler için ayrılmıştır. Gönderen, ödeme yapılacak yer olarak üstveri öğesini asla seçmemelidir.

| Tür kodu | Anlamı | Adreste yapılması gereken |
|---|---|---|
| `0xC0` | Yalnızca görüntüleme anahtarları için doğum yüksekliği | Yok sayın |
| `0xC1`, `0xC2` | Yalnızca tam görüntüleme anahtarları için anahtar türetme verileri | Yok sayın |
| `0xC3` ile `0xDF` arası | Atanmamış | Yok sayın |
| `0xE0` | Adres sona erme yüksekliği | Yalnızca Revision 2: Uygulayın veya adresi reddedin |
| `0xE1` | Adres sona erme zamanı | Yalnızca Revision 2: Uygulayın veya adresi reddedin |
| `0xE2` | Yalnızca görüntüleme anahtarları için kuantum sonrası dizin eşlemesi | Adreslerde izin verilmez |
| `0xE3` ile `0xFC` arası | Atanmamış | Adresi reddedin |

### Revision 2 neleri değiştiriyor

Revision 2 of ZIP 316 bir Taslak olduğundan ayrıntılar değişebilir. Revision 1 geri çekilmiştir.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Mainnet öneki | `u1` | `zu1` | `tu1` |
| Şeffaf alıcılar | İsteğe bağlı | İzin verilmez | İzin verilir |
| Korumalı alıcı zorunluluğu | Evet | Uygulamada evet | Hayır |
| Sona erme üstverisi | İzin verilmez | İzin verilir | İzin verilir |

Yeni önekler, bir kişinin adresin şeffaf fon kabul edip edemeyeceğini ilk harflerinden anlamasını sağlar.

NU8 ayrıca kuantum sonrası (PQ) imzalarla korunan şeffaf çıktıları da kullanıma sundu. Yine bir Taslak olan [ZIP 273](https://zips.z.cash/zip-0273), bunlara 33 baytlık içerikle geçici `0x04` alıcı tür kodunu verir. Üreticiler bu alıcıyı yalnızca `tu` adresine, tek başına veya bir Orchard alıcısıyla birlikte yerleştirebilir. ZIP 48 eşikli (çoklu imzalı) adreslerde PQ alıcısı tek alıcı olmalıdır.

### Geliştiricilere tavsiyeler

- **Gerçek fonlar için bakımı sürdürülen kütüphaneleri kullanın.** Bir web uygulaması için, Rust crate'ini `zcash_address` kullanarak WebAssembly biçimine derlemeyi, JavaScript içinde kendi kod çözücünüzü yazmaya tercih edebilirsiniz.
- **Kodu çözülmüş alıcıları karşılaştırın.** İki farklı UA dizgesi aynı alıcıyı içerebilir; bu nedenle yalnızca dizgeleri karşılaştırmak eşleşmeyi gözden kaçırmanıza yol açabilir.
- **Adresin yeterli bölümünü gösterin.** Ekranda bir UA'yı kısaltırsanız ZIP 316, en azından ilk 20 karakterin gösterilmesini zorunlu kılar.
- **Resmî test vektörleriyle sınayın.** Kendi yazdığınız ayrıştırıcıyı, bu vektörleri geçene kadar bir çalışma projesi olarak değerlendirin.

### Sözlük

| Terim | Anlamı |
|---|---|
| Unified address (UA) | Bir veya daha fazla alıcı içeren tek bir adres dizgesi |
| Receiver | Belirli bir protokolü kullanarak birine ödeme yapmak için gereken veriler |
| Item | UA'daki tek bir girdi: bir alıcı veya üstveri parçası |
| Typecode | Bir öğenin türünü tanımlayan sayı |
| Consumer | Ödeme gönderen cüzdan gibi bir adresi okuyan yazılım |
| Producer | Adres oluşturan yazılım |
| HRP | İnsan tarafından okunabilir bölüm; adres türünü ve ağı belirten önek |
| Bech32m | UA dizgeleri için kullanılan metin kodlaması |
| F4Jumble | UA'yı kurcalanmaya karşı koruyan, tersine çevrilebilir karıştırma adımı |
| Malleability | Bir adresi, sahibinin anahtarları olmadan farklı ve geçerli bir adrese dönüştürebilme olanağı |

## Görsel / Benzetme

Bir UA'yı, içinde etiketli birkaç kart bulunan mühürlü bir zarf gibi düşünün. Her kart, aynı kişiye ödeme yapmanın farklı bir yoludur.

Kullanmak için zarfı açın (Bech32m), karıştırılmış içeriği yeniden sıraya koyun (F4Jumble), mührü denetleyin (dolgu) ve kartları okuyun (alıcılar). Mühür bozulmuşsa veya bir kart iki kez görünüyorsa zarfın tamamını reddedin.

## Sık Yapılan Hatalar

- **Bech32m'den sonra durmak.** Geçerli bir sağlama toplamı, içindeki alıcılar hakkında hiçbir şey söylemez.
- **Tür kodu sırasını ödeme sırası sanmak.** Öğeler, tür kodları en düşükten en yükseğe olacak şekilde saklanır. Ödeme tercihi, Orchard ile başlayan ayrı bir listedir.
- **Ironwood alıcı aramak.** Orchard alıcısı (`0x03`), her iki havuzu da kapsar; çünkü alıcı protokole aittir.
- **Revision 2 kurallarını `u1` adresine uygulamak.** Sona erme üstverisi yalnızca `zu` ve `tu` önekleriyle geçerlidir.

## Kaynaklar

- [ZIP 316: Birleşik Adresler ve Birleşik Görüntüleme Anahtarları](https://zips.z.cash/zip-0316)
- [`zcash_address` crate'i](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) ve [birleşik adres test vektörleri](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- [`f4jumble` crate'i](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) ve [test vektörleri](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Cüzdanlar için NU6.3 Sonuçları](https://zips.z.cash/zip-0326) (Taslak)
- [ZIP 219: Sapling Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0219) (Taslak durumunda; NU8 tarihinden bu yana Mainnet'te etkin)
- [ZIP 273: Kuantum Sonrası Şeffaf Protokol](https://zips.z.cash/zip-0273) (Taslak durumunda; NU8 tarihinden bu yana Mainnet'te etkin)

## İlgili Sayfalar

- [Birleşik Adresler](/using-zcash/unified-addresses): Kodlama ayrıntılarını içermeyen kullanıcı rehberi.
- [Zcash Adresler](/zero-to-zero-knowledge/zcash-addresses): Adres türlerine yönelik başlangıç düzeyinde bir giriş.
- [Zcash Adresleri Görselleştirme](/guides/visualizing-zcash-addresses): Farklı alıcılar içeren UA örnekleri.
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys): ZIP 316 kodlamasını kullanan anahtarlar.
- [Orchard](/zcash-tech/orchard): `0x03` alıcısının arkasındaki protokol.
- [Ironwood](/zcash-tech/ironwood): Artık bu ödemeleri alan havuz.
- [NU8](/zcash-tech/nu8): Sapling için yeni değer girişini durduran yükseltme.
