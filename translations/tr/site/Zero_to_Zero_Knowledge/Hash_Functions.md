# Zero to Zero Knowledge: Hash Fonksiyonları

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Bu seri, gizliliği koruyan protokollerin temel yapı taşlarını ele alır. 1. bölümde, blokzincirlerin blokları birbirine bağlamak, verilere ilişkin kriptografik taahhüt oluşturmak ve anahtar türetmek için kullandığı temel bir kriptografi aracı olan özet fonksiyonu (hash function) incelenir. Serinin sonraki sayfalarında burada açıklanan özelliklerden yararlanılır.

## Özet fonksiyonu ne yapar?

Özet fonksiyonu, herhangi bir uzunluktaki girdiyi alır ve sabit uzunlukta bir çıktı üretir.

| Terim | Anlamı |
|---|---|
| Mesaj | Özetlenecek girdi |
| Özet fonksiyonu | Girdiyi işleyen algoritma |
| Özet değeri (digest) | Sabit uzunluktaki çıktı |

Girdideki tek bir karakteri değiştirmeniz bile çıktıyı tamamen değiştirir. Bunu bir [çevrimiçi özetleme aracı](https://cryptii.com/pipes/hash-function) ile deneyebilirsiniz: Herhangi bir metin girin ve farklı algoritmaların çıktılarını karşılaştırın.

## Kriptografik özet fonksiyonunun özellikleri

| Özellik | Anlamı |
|---|---|
| Deterministik | Aynı girdi her zaman aynı çıktıyı verir |
| Ön görüntüye dayanıklı (tek yönlü) | Bir özet değeri verildiğinde, bu değeri üreten bir girdi bulmak hesaplama açısından olanaksızdır |
| İkinci ön görüntüye dayanıklı | Bir girdi verildiğinde, aynı özete sahip farklı bir girdi bulmak hesaplama açısından olanaksızdır |
| Çakışmaya dayanıklı | Aynı özete sahip herhangi iki farklı girdi bulmak hesaplama açısından olanaksızdır |

Gerçek özet fonksiyonları bu özelliklere göre değerlendirilir. Bir fonksiyon uygulamada bu özelliklerden birini yitirdiğinde güvenlik amacıyla kullanılmamalıdır.

## Yaygın özet fonksiyonları

| Fonksiyon | Notlar |
|---|---|
| SHA-256 (SHA-2 ailesi) | Bitcoin tarafından kullanılır; yaygın biçimde kullanıma alınmıştır |
| SHA-3 (Keccak) | SHA-2'den farklı şekilde oluşturulmuş en yeni NIST standardıdır |
| BLAKE2b | Hızlı ve güvenlidir. Zcash, örneğin [ZIP 32](https://zips.z.cash/zip-0032) anahtar türetmede ve [ZIP 244](https://zips.z.cash/zip-0244) işlem tanımlayıcılarında bunu kullanır. [blake2.net](https://www.blake2.net) adresine bakın |
| MD5 | **Güvenli değildir.** Uygulanabilir çakışmalar mevcuttur, bu nedenle güvenlik amacıyla kullanılmamalıdır. Yalnızca güvenlik amacı taşımayan, hızlı bir sağlama toplamı olarak kullanımı sürmektedir |

## Özet fonksiyonları nerelerde kullanılır?

### Bütünlük denetimleri

Bir sağlama toplamı, bir dosyanın değiştirilmediğini veya bozulmadığını doğrulamanızı sağlar. Cüzdan yazılımı indirdiğinizde, yayımlanan özet ile dosyanızın özetini karşılaştırarak bunların eşleşip eşleşmediğini görebilirsiniz.

### Merkle ağaçları

Bir Merkle (hash) ağacında her yaprak, bir veri bloğunun özetiyle; her dal ise çocuklarının özetiyle etiketlenir. Kök, tüm veriler için kısa bir kriptografik taahhüttür: Herhangi bir yaprağın bu ağaca ait olduğu, kısa bir özet dizisiyle kanıtlanabilir. Merkle ağaçları, ağdaki eşlerin aldıkları verilerin değiştirilmediğini denetlemesini sağlar.

### Zcash note kriptografik taahhüt ağacı

Korumalı havuzlar, note kriptografik taahhütlerini bir Merkle ağacında tutar. Harcama yapan kişi, sıfır bilgi kanıtıyla note'un ağacın yapraklarından biri olduğunu, ancak hangisi olduğunu açıklamadan kanıtlar. Ağaç, kanıtların içinde denetlenmesi düşük maliyetli olacak şekilde tasarlanmış özetlerden oluşturulur: Sapling içindeki Pedersen özetleri ve Orchard içindeki Sinsemilla. Gizlilik, kriptografik taahhütlerden ve kanıttan kaynaklanır; ağaç ise kanıtın denetlendiği yapıdır.

### Blok özetleri

Bitcoin tarzı Zincirlerde her blok başlığı, önceki bloğun özetini, bloğun işlemlerinin Merkle kökünü, zaman damgasını, zorluk hedefini ve nonce'u içerir. Başlık, çift SHA-256 ile özetlenir. Önceki bloklardan herhangi birini değiştirmek, ondan sonraki tüm özetleri değiştirir; Zincir'in uygulamada değiştirilemez olmasını sağlayan da budur.

### İş kanıtı: Equihash

Zcash madenciliği, genelleştirilmiş doğum günü problemi üzerine kurulu, belleğe dayalı bir iş kanıtı algoritması olan Equihash'yı kullanır. Şu makaleye bakın: [Equihash: Genelleştirilmiş Doğum Günü Problemine Dayalı Asimetrik İş Kanıtı](https://eprint.iacr.org/2015/946).

## Daha fazla bilgi

- [Özet fonksiyonu (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Serinin tamamı
