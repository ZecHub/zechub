<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Para Politikası

## Özet

* Zcash toplam arzı 21 milyon ZEC ile sınırlıdır; bu, Bitcoin ile aynı üst sınırdır.
* NU7 6 Kasım 2026'da etkinleştiğinden beri yaklaşık her 25 saniyede yeni bir blok gelir ve 0.52083333 ZEC oluşturur.
* Böylece günde yaklaşık 1.800 yeni ZEC üretilir; bu, NU7 öncesindeki günlük miktarla aynıdır.
* NU8 itibarıyla (17 Aralık 2026'da 3.685.000 numaralı blokta), her blok ödülü madenciye %80, Future Dev and Legal Defense Fund Lockbox'a %8 ve Deferred Dev Fund Lockbox'a %12 olarak bölünür.
* Blok ödülü yaklaşık her dört yılda bir yarıya iner. Bir sonraki yarılanmanın Kasım 2028 sonlarında gerçekleşmesi bekleniyor.

## Temel Açıklama

### Zcash ekonomisi nasıldır?

Zcash para tabanı, Bitcoin'in 21 milyon ZEC para birimiyle sınırlı sabit arzıyla aynıdır. Ortalama her 25 saniyede bir (NU7 6 Kasım 2026'da etkinleşmeden önce 75 saniyede bir), yeni bir [blok](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) Zcash blokzincirine kazılır ve 0.52083333 ZEC tutarında blok ödülü dolaşıma girer. NU7 öncesinde ödül blok başına 1.5625 ZEC idi; [ZIP 218](https://zips.z.cash/zip-0218) blok süresiyle birlikte ödülü üçte bire indirdi, bu nedenle günlük yeni ZEC miktarı değişmedi.

NU8 17 Aralık 2026'da 3.685.000 numaralı blokta etkinleştiğinden beri, 0.52083333 ZEC madenciye %80 (0.41666668 ZEC ve işlem ücretleri), Future Dev and Legal Defense Fund Lockbox'a %8 (0.04166666 ZEC) ve Deferred Dev Fund Lockbox'a %12 (0.06249999 ZEC) olarak bölünür. Zcash Community Grants kapsamındaki %8'lik akış NU8 itibarıyla sona erdi ([ZIP 1018](https://zips.z.cash/zip-1018)). %12'lik Deferred lockbox değişmedi.

21 milyon ZEC dolaşıma girene kadar blok ödülü miktarı yaklaşık her dört yılda bir yarıya iner. Zcash enflasyonu, Bitcoin'inkini neredeyse tamamen taklit eder. Yeni coinler oluşturuldukça enflasyonun düştüğünü ve her yarılanmada oranın önemli ölçüde azaldığını unutmamak gerekir.

## Görsel / Benzetme

Mühürlü bir kasanın önünde duran bir coin dağıtıcısı düşünün. Kasada toplam 21 milyon ZEC bulunur ve kimse kasaya tek bir coin bile ekleyemez.

Dağıtıcı her 25 saniyede bir, 0.52083333 ZEC tutarında küçük bir avuç yeni coin bırakır. Bloğu bulan madenci bu avucun %80'ini alır. %8'i Future Dev and Legal Defense Fund Lockbox'a gider. Kalan %12 ise Deferred Dev Fund Lockbox'a gider.

Yaklaşık her dört yılda bir bu avuç yarı boyutuna iner. Buna yarılanma denir.

NU7 avuçların üç kat daha sık gelmesini ve her birinin üç kat küçülmesini sağladı. Günlük yeni coin miktarı aynı kaldı.

## Ayrıntılı İnceleme

### Dönemlere göre günlük yeni ZEC miktarı

Yarılanmalar blok başına ödülü düşürür. Daha hızlı bloklar (2019'da Blossom, 2026'da NU7) blok süresiyle birlikte blok başına ödülü de düşürür; böylece günlük miktar aynı kalır.

| Dönem | Blok süresi | Blok başına ödül | Günlük yeni ZEC |
|:--|:--|:--|:--|
| Başlangıç dönemi, 2016-2019 | 150 saniye | 12.5 ZEC | 7.200 |
| [Blossom](/zcash-tech/blossom), Aralık 2019-Kasım 2020 | 75 saniye | 6.25 ZEC | 7.200 |
| İlk yarılanma ([Canopy](/zcash-tech/canopy)), Kasım 2020-Kasım 2024 | 75 saniye | 3.125 ZEC | 3.600 |
| İkinci yarılanma ([NU6](/zcash-tech/nu6)), Kasım 2024-Kasım 2026 | 75 saniye | 1.5625 ZEC | 1.800 |
| [NU7](/zcash-tech/nu7), Kasım 2026-2028 sonları | 25 saniye | 0.52083333 ZEC | 1.800 |
| Üçüncü yarılanma, Kasım 2028 sonlarında bekleniyor | 25 saniye | Mevcut ödülün yarısı | Yaklaşık 900 |

Her günlük değer, blok başına ödülün bir gündeki blok sayısıyla (86,400 saniyenin blok süresine bölünmesiyle) çarpılmasıyla hesaplanır. Gerçek blok süreleri biraz değiştiğinden günlük ihraç miktarı bu sayıların çevresinde küçük farklılıklar gösterir.

NU8 itibarıyla %8'lik pay artık Zcash Community Grants'a gitmiyor. Üçüncü yarılanmaya kadar Future Dev and Legal Defense Fund Lockbox'ta birikir. %12'lik Deferred lockbox değişmedi.

### Bir sonraki yarılanma ne zaman gerçekleşecek?

NU7 blokları üç kat daha sık hale getirdiği için bir sonraki yarılanmanın blok numarası değişti. Bir sonraki yarılanma 6.132.390 numaralı blokta gerçekleşecek; bunun Kasım 2028 sonlarında olması öngörülüyor ([ZIP 259](https://zips.z.cash/zip-0259)). Daha eski makalelerde 4.406.400 numaralı blok belirtilir. Bu sayı NU7 öncesinde doğruydu.

### Ücretler ve Ağ Sürdürülebilirliği Mekanizması

NU7 itibarıyla her bloktaki işlem ücretlerinin %60'ı dolaşımdan çıkarılır ve kamuya açık bir rezervde tutulur. 8.939.664 numaralı bloktan itibaren (Şubat 2031 civarında olması öngörülüyor), her blok bu rezervin belirli bir kısmını normal blok ödülüne ek olarak madencilere öder. 21 milyonluk üst sınır değişmez. [Ağ Sürdürülebilirliği Mekanizması](/zcash-tech/network-sustainability-mechanism) sayfasında nasıl çalıştığı açıklanır.

## İlgili Sayfalar

- [NU7](/zcash-tech/nu7): 25 saniyelik blokları ve mevcut blok ödülünü getiren ağ yükseltmesi.
- [NU8](/zcash-tech/nu8): önceki ZCG %8'lik akışı Future Dev and Legal Defense Fund Lockbox'a yönlendiren ağ yükseltmesi.
- [Ağ Sürdürülebilirliği Mekanizması](/zcash-tech/network-sustainability-mechanism): Her bloktaki ücretlerin %60'ının nereye gittiği ve ne zaman geri döndüğü.
- [Geliştirme Fonu](/start-here/development-fund): Blok ödülündeki geliştirme payının geçmişi.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): tarihleri ve blok yükseklikleriyle tüm Zcash yükseltmeleri.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): NU8 tarihine kadar %8'lik payı alan kuruluş.
- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools): Çoğu madencinin blok ödülündeki payını kazandığı yerler.

### Kaynaklar

[Zcash ekonomisi nasıldır?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218: 25 saniyelik Blok Hedefi Aralığı](https://zips.z.cash/zip-0218)

[ZIP 259: NU7 Ağ Yükseltmesinin Devreye Alınması](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018: Future Dev and Legal Defense Fund Lockbox](https://zips.z.cash/zip-1018)

**Son güncelleme:** Aralık 2026
