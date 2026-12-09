<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Parasal Politika

## Özetle

- Arz, Bitcoin ile aynı üst sınır olan **21 milyon ZEC** ile sınırlandırılmıştır.
- Blok ödülü (block reward) yaklaşık her 4 yılda bir yarıya iner. Şimdiye kadarki yarılanmalar 2020 ve 2024'te gerçekleşti; bir sonraki yarılanmanın 2028'de gerçekleşmesi bekleniyor.
- **Ağ Yükseltmesi 7 (NU7)**, 3.543.405 numaralı blokta üretim takvimini değiştirdi: Bloklar artık 75 saniye yerine **25 saniyede** bir geliyor ve her blokta önceki ödülün üçte biri veriliyor. Günlük ihraç miktarı yaklaşık olarak aynı kalıyor.
- NU7 tarihinden bu yana **işlem ücretlerinin %60'ı** madencilere gitmek yerine dolaşımdan çıkarılıyor. Bu ücretler kalıcı olarak yok edilmiyor: Protokol, ilerideki blok ödülleri aracılığıyla yeniden ihraç edilecek şekilde tasarlandı.
- **Her blok ödülünün %20'si** ekosistemin gelişimini finanse ediyor; kalan %80'i madencilere gidiyor.

---

## Zcash ekonomisi nasıldır?

Zcash'ın arzı 21 milyon ZEC ile sınırlandırılmıştır. Yeni coin'ler dolaşıma yalnızca blok ödülü olarak girer ve arz tükenene kadar ödül belirlenmiş bir takvime göre yarıya iner. Enflasyon, Bitcoin'de olduğu gibi her yarılanmayla düşer.

[blok](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.), bir madencinin Zincir'e eklediği işlem grubudur. Madenci, blok ödülünü ve işlem ücretlerinin bir kısmını alır.

## NU7 ile neler değişti?

| | NU7 Öncesinde | NU7 tarihinden bu yana |
|--|--|--|
| Bloklar arasındaki süre | 75 saniye | 25 saniye |
| Günlük blok sayısı | 1.152 | 3.456 |
| Blok başına ödül | 1,5625 ZEC | 0,52083333 ZEC |
| Günlük yeni ZEC miktarı | yaklaşık 1.800 | yaklaşık 1.800 |
| İşlem ücretleri | Tamamı madenciye ödenir | %40'ı madenciye, %60'ı dolaşımdan çıkarılır |

Bloklar üç kat daha sık geldiği için her blokta önceki ödülün üçte biri verilir. Yarılanmalar, aralarındaki blok sayısı üç katına çıkarılarak 5.040.000'e yükseltildiğinden ([ZIP 218](https://zips.z.cash/zip-0218)), gerçek zamanla yaklaşık her 4 yılda bir gerçekleşmeye devam eder. Aşağı yuvarlama nedeniyle toplam miktar öncekinden biraz daha az olur: Etkin üst sınır, 21 milyonun yaklaşık 0,68 ZEC altında kalır.

### Ücretler ve Ağ Sürdürülebilirliği Mekanizması

[ZIP 235](https://zips.z.cash/zip-0235), her bloktaki ücretlerin %60'ını dolaşımdan çıkarır. Ağ Sürdürülebilirliği Mekanizması ([ZIP 237](https://zips.z.cash/zip-0237)), çıkarılan değerin birikimli bakiyesini tutar ve yeniden ihraç başladığında bu bakiyenin küçük bir kısmını her blok ödülüne ekler. Bu başlangıç, 8.939.664 numaralı blok gibi oldukça ileri bir tarihe ayarlanmıştır; dolayısıyla bugün gerçekleşen ihracı etkilemez. Amaç, çıkarılan ücretlerin tamamen yok olmasına izin vermek yerine uzun vadeli ihracı yarılanma takvimine bağlı tutmaktır.

## Blok ödülü nasıl dağıtılır?

| Pay | Alıcı |
|--|--|
| %80 | Madenciler |
| %8 | Zcash Community Grants (ZCG) |
| %12 | Coin sahiplerinin kontrolündeki fon |

İki finansman akışı, üçüncü yarılanmaya kadar devam eder ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Kasım 2024'ten önce, [ZIP 1014](https://zips.z.cash/zip-1014) kapsamında özgün geliştirme fonu, üç kuruluş arasında paylaştırılmak üzere %20 alıyordu. Fonun nasıl kullanıldığını öğrenmek için [Zcash Geliştirme Fonu](/start-here/development-fund) sayfasına bakın.

## Kaynaklar

[ZIP 259: Ağ Yükseltmesi 7](https://zips.z.cash/zip-0259)

[ZIP 218: 25 saniyelik blok aralığı hedefi](https://zips.z.cash/zip-0218)

[ZIP 237: Ağ Sürdürülebilirliği Mekanizması](https://zips.z.cash/zip-0237)

[Zcash ekonomisi nasıldır?](https://z.cash/support/faq/)
