# Zcash Geliştirme Fonu

## Özet

- Zcash, kendi geliştirme çalışmalarını blok ödüllerinden finanse eder; böylece geliştiricileri dış yatırımcılara bağımlı olmaz
- NU8 tarihinden (17 Aralık 2026) bu yana her blok ödülünün %8’i Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasına, %12’si ise coin sahiplerinin kontrol ettiği bir fona aktarılır. Madenciler geri kalanını alır
- Fonlama her ağ yükseltmesiyle değişti: başlangıçta kurucu ödülü, 2020’den itibaren Geliştirme Fonu, 2024’ten itibaren kilitli kasa, Kasım 2025’ten itibaren coin sahiplerinin kontrolü ve ZCG akışının NU8 tarihinde sona ermesi
- Coin sahipleri %12’lik fonun nasıl kullanılacağına oy verir. %8’lik kilitli kasanın henüz ödeme kuralları yoktur
- Fon mu arıyorsunuz? Yeni çalışmalar için Zcash Community Grants’a (kalan hazinesinden), tamamladığınız çalışmalar için coin sahiplerinin geriye dönük hibelerine başvurun

## Kimler için

- Zcash’ın nasıl finanse edildiğini öğrenmek isteyen yeni Zcash kullanıcıları
- Fon arayan geliştiriciler, yazarlar ve çevirmenler
- Neye oy verdiklerini anlamak isteyen coin sahipleri

## Bunun önemi

Zcash’ın sahibi olan bir şirket yoktur. Yine de birilerinin cüzdanlar, düğüm yazılımları, araştırma ve eğitim için ödeme yapması gerekir. Yatırımcılardan para toplamak yerine Zcash, her yeni blok ödülünün bir kısmını geliştirme için ayırır. Böylece Zcash’ı geliştirenler, kullanıcılarına ve gizlilik misyonuna odaklanır.

## Nasıl değişti

| Dönem | Ne oldu | Her blok ödülünün dağılımı |
|---|---|---|
| 2016 - 2020 | **Kurucu ödülü.** İlk yarılanmaya kadar Zcash’ın kurucularına, ilk yatırımcılarına, çalışanlarına ve Zcash Foundation’a ödeme yapıldı | %20 kurucu ödülüne |
| Kasım 2020 - Kasım 2024 | **Geliştirme Fonu**, [Canopy](/zcash-tech/canopy) ([ZIP 1014](https://zips.z.cash/zip-1014)) ile oluşturuldu | %7 Electric Coin Company’a, %5 Zcash Foundation’ye, %8 Büyük Hibeler’e (sonradan Zcash Community Grants) |
| Kasım 2024 - Kasım 2025 | **Kilitli kasa**, [NU6](/zcash-tech/nu6) ([ZIP 1015](https://zips.z.cash/zip-1015)) ile oluşturuldu | %8 Zcash Community Grants’e, %12 ertelenmiş geliştirme fonu kilitli kasasına; topluluk kullanımına karar verene kadar burada tutuldu |
| Kasım 2025 - Aralık 2026 | **Coin sahiplerinin kontrolü**, [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)) ile başlatıldı | %8 Zcash Community Grants’e, %12 Coin Sahiplerinin Kontrolündeki Fona; fon kilitli kasada biriktirilenlerle oluşturuldu |
| Aralık 2026 - üçüncü yarılanma | **NU8**, 17 Aralık 2026’da 3.685.000 numaralı blokta etkinleştirildi ([ZIP 1018](https://zips.z.cash/zip-1018)) | %8 Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasına, %12 Coin Sahiplerinin Kontrolündeki Fona |

Her dönemde madenciler kalan %80’i almıştır.

## Bugün nasıl işliyor

NU8, 17 Aralık 2026’da (3.685.000 numaralı blokta) etkinleştirildiğinden beri her blok ödülünden iki fonlama akışı ayrılır:

- **%8 Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasına** ([ZIP 1018](https://zips.z.cash/zip-1018)). Bu, eski Ertelenmiş Geliştirme Fonu Kilitli Kasasından ayrı, yeni bir kilitli kasadır. Daha önce Zcash Community Grants’a giden aynı %8, üçüncü yarılanmaya (6.132.390 numaralı blok) kadar burada birikir. Konsensüs kuralları buradan değer aktarmaz; gelecekteki bir ZIP ödeme mekanizmasını tanımlamalıdır. ZIP 1018 ayrıca ZCG Komitesinin, etkinleştirmeden sonraki 30 gün içinde 50.000 ZEC’ı dolaşımdan çıkarıp Ağ Sürdürülebilirliği Mekanizmasına aktarmasını gerektirir.
- **%12 Coin Sahiplerinin Kontrolündeki Fona.** NU6.1’dan bu yana değişiklik yoktur. Fon, önceki kilitli kasada biriktirilen coinlerle başlatıldı. Coin sahipleri, hibeleri buradan ödeyip ödememeye veya fonu olduğu gibi bırakmaya oy verir. Anahtar Sahibi Kuruluşlar fonları tutar ve bunları yalnızca coin sahiplerinin karar verdiği şekilde kullanmakla yasal olarak yükümlüdür ([ZIP 1016](https://zips.z.cash/zip-1016)).

Zcash Community Grants kalan hazinesiyle faaliyetlerine devam eder, ancak artık yeni blok ödüllerinden pay almaz.

Bu model, Zcash’ın üçüncü yarılanmasına kadar sürer. Ardından topluluk modeli sürdürmeye, değiştirmeye veya sona erdirmeye karar verir.

## Kim karar veriyor

- **Zcash Community Grants**, başvuruları inceler ve her hibe için oy verir (yeni blok ödüllerinden değil, mevcut hazinesinden finanse edilir).
- **Coin sahipleri**, %12’lik fonla ilgili tekliflerde ZEC’larıyla oy verir. Oy vermek için coinlerini kilitlemezler.
- **Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasasının** henüz ödeme kuralları yoktur. Gelecekteki bir ZIP bu kuralları tanımlayacaktır.
- **Fonlamanın kendisinde yapılacak değişiklikler**, topluluğun [Zcash Topluluk Forumu](https://forum.zcashcommunity.com)’nda görüşmesinin ardından yeni bir ZIP ve ağ yükseltmesi gerektirir.

Daha genel bilgi için [Zcash Yönetişim](/zcash-community/zcash-governance) ve [Zcash’ın organizasyonu](/start-here/how-zcash-is-organized) sayfalarına bakın.

## Nasıl fon alabilirsiniz

- **Yapmak istediğiniz yeni çalışmalar:** [Zcash Community Grants](/zcash-organizations/zcash-community-grants)’a başvurun (kalan fonlarından).
- **Tamamladığınız çalışmalar:** Her çeyrekte düzenlenen [Coin Sahiplerinin Yönlendirdiği Geriye Dönük Hibeler](/zcash-organizations/coinholder-directed-retroactive-grants) programına başvurun.
- **Bu wiki’ye küçük katkılar:** ZecHub, ZEC’ta katkıda bulunanlara bahşiş verir. [ZecHub’ın geliştirilmesine yardımcı olun](/contribute/help-build-zechub) sayfasına bakın.

## Daha fazla bilgi

- [Canopy](/zcash-tech/canopy): Geliştirme Fonunun nasıl başladığı
- [NU6](/zcash-tech/nu6): Ertelenmiş Geliştirme Fonu Kilitli Kasası
- [NU6.1](/zcash-tech/nu6-1): Coin sahiplerinin %12’lik fon üzerindeki kontrolü
- [NU8](/zcash-tech/nu8): Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasası
- [Zcash Parasal Politika](/start-here/zcash-monetary-policy): blok ödülleri ve yarılanmalar
- [ZIP 1016](https://zips.z.cash/zip-1016): Coin Sahiplerinin Kontrolündeki Fonun kuralları
- [ZIP 1018](https://zips.z.cash/zip-1018): Gelecekteki Geliştirme ve Hukuki Savunma Fonu Kilitli Kasası
