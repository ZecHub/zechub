# Zero to Zero Knowledge: Özet Fonksiyonları

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Bu seri, gizliliği koruyan protokollerin temel yapı taşlarını ele alır. 1. bölümde, blokzincirlerin blokları birbirine bağlamak, verilere kriptografik taahhütte bulunmak ve anahtar türetmek için kullandığı temel bir kriptografi aracı olan özet fonksiyonu inceleniyor. Serinin sonraki sayfaları, burada açıklanan özelliklere dayanır.

## Özet fonksiyonu ne yapar

Bir özet fonksiyonu, herhangi bir uzunluktaki girdiyi alır ve sabit uzunlukta bir çıktı üretir.

| Terim | Anlamı |
|---|---|
| Mesaj | Özeti alınacak girdi |
| Özet fonksiyonu | Girdiyi işleyen algoritma |
| Özet değeri (özet) | Sabit uzunluktaki çıktı |

Girdideki tek bir karakteri değiştirmeniz, çıktıyı tamamen değiştirir. Bunu bir [çevrimiçi özet aracı](https://cryptii.com/pipes/hash-function) ile deneyebilirsiniz: Herhangi bir metin girip farklı algoritmaların çıktılarını karşılaştırın.

## Kriptografik özet fonksiyonunun özellikleri

| Özellik | Anlamı |
|---|---|
| Belirlenimci | Aynı girdi her zaman aynı çıktıyı verir |
| Ön görüntüye dayanıklı (tek yönlü) | Bir özet değeri verildiğinde, onu üreten bir girdi bulmak uygulanabilir değildir |
| İkinci ön görüntüye dayanıklı | Bir girdi verildiğinde, aynı özete sahip farklı bir girdi bulmak uygulanabilir değildir |
| Çakışmaya dayanıklı | Aynı özete sahip herhangi iki farklı girdi bulmak uygulanabilir değildir |

Gerçek özet fonksiyonları bu özelliklere göre değerlendirilir. Bir fonksiyon pratikte bu özelliklerden birini yitirdiğinde güvenlik amacıyla kullanılmamalıdır.

## Yaygın özet fonksiyonları

| Fonksiyon | Notlar |
|---|---|
| SHA-256 (SHA-2 ailesi) | Bitcoin tarafından kullanılır; yaygın olarak kullanımdadır |
| SHA-3 (Keccak) | En yeni NIST standardıdır; SHA-2'den farklı bir yapıda tasarlanmıştır |
| BLAKE2b | Hızlı ve güvenlidir. Örneğin Zcash, [ZIP 32](https://zips.z.cash/zip-0032) anahtar türetmede ve [ZIP 244](https://zips.z.cash/zip-0244) işlem tanımlayıcılarında bunu kullanır. [blake2.net](https://www.blake2.net) adresine bakın |
| MD5 | **Kırılmıştır.** Pratik çakışmalar mevcuttur; bu nedenle güvenlik amacıyla kullanılmamalıdır. Yalnızca güvenlik amacı taşımayan hızlı bir sağlama toplamı olarak varlığını sürdürür |

## Özet fonksiyonları nerelerde kullanılır

### Bütünlük denetimleri

Bir sağlama toplamı, dosyanın değiştirilmediğini veya bozulmadığını doğrulamanızı sağlar. Cüzdan yazılımı indirdiğinizde, yayımlanan özeti dosyanızın özetiyle karşılaştırarak eşleşip eşleşmediklerini görebilirsiniz.

### Merkle ağaçları

Bir Merkle (özet) ağacı, her yaprağı bir veri bloğunun özetiyle, her dalıysa çocuklarının özetiyle etiketler. Kök, tüm verilere yönelik kısa bir kriptografik taahhüttür: Her yaprağın bu ağaca ait olduğu, kısa bir özet yoluyla kanıtlanabilir. Merkle ağaçları, ağdaki eşlerin aldıkları verilerin değiştirilmediğini doğrulamalarını sağlar.

### Zcash note kriptografik taahhüt ağacı

Korumalı havuzlar, note kriptografik taahhütlerini bir Merkle ağacında tutar. Harcama yapan kişi, hangi yaprak olduğunu açıklamadan, sıfır bilgi kanıtıyla note'un ağacın bir yaprağı olduğunu kanıtlar. Ağaç, kanıtların içinde denetlenmesi düşük maliyetli olacak şekilde tasarlanmış özetlerle oluşturulur: Sapling içindeki Pedersen özetleri ve Orchard içindeki Sinsemilla. Gizlilik, kriptografik taahhütlerden ve kanıttan gelir; kanıtın denetlendiği yapı ağaçtır.

### Blok özetleri

Bitcoin tarzı Zincirlerde her blok başlığı, önceki bloğun özetini, bloğun işlemlerinin Merkle kökünü, zaman damgasını, zorluk hedefini ve nonce'u içerir. Başlık, çift SHA-256 ile özetlenir. Önceki bloklardan herhangi birini değiştirmek, ondan sonraki tüm özetleri değiştirir; Zincirin pratikte değiştirilemez olmasını sağlayan da budur.

### İş ispatı: Equihash

Zcash madenciliğinde, genelleştirilmiş doğum günü problemi üzerine kurulu, belleği yoğun kullanan bir iş ispatı algoritması olan Equihash kullanılır. Bulmacanın nasıl çalıştığını ve Zcash tarafından nasıl kullanıldığını görmek için [Equihash](/zcash-tech/equihash) sayfasına bakın. [Equihash: Genelleştirilmiş Doğum Günü Problemine Dayalı Asimetrik İş İspatı](https://eprint.iacr.org/2015/946) başlıklı çalışmaya da bakın.

## Daha fazla okuma

- [Özet fonksiyonu (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Serinin tamamı
