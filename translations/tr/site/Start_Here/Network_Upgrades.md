# Zcash Ağ Yükseltmeleri

Zcash, her düğümün üzerinde uzlaştığı ve belirli bir blok yüksekliğinde etkinleşen kurallarda yapılan eşgüdümlü değişiklikler olan ağ yükseltmeleriyle gelişir. Aşağıdaki yükseltmelerin çoğunun, nelerin değiştiğini ve nedenini sade bir dille açıklayan kendi sayfası vardır. Zcash için yeni misiniz? Sprout'ten NU8'e kadar sırayla okuyun.

Zcash gizliliğinin bu yükseltmeler boyunca nasıl geliştiğini görsel olarak incelemek için [Gizliliğin Evrimi](https://zechub.wiki/zcash-evolution) sayfasına bakın. Bu sayfa dizindir. Diğeri zaman çizelgesidir.

<div className="hidden md:block">

| Yükseltme | Etkinleşme (UTC) | Blok | Dal kimliği | Neleri değiştirdi |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 Ekim 2016 | başlangıç | 00000000 | Başlangıç: ilk korumalı havuz ve zk-SNARK özel işlem |
| [Overwinter](../zcash-tech/overwinter) | 26 Haziran 2018 | 347,500 | 5ba81b19 | Güvenli yükseltmeleri mümkün kılan yeniden oynatma koruması, işlem sürümleme ve süre sonu |
| [Sapling](../zcash-tech/sapling) | 29 Ekim 2018 | 419,200 | 76b809bb | Telefonlarda ve donanım cüzdanlarında kullanılabilecek kadar hızlı, verimli korumalı işlemler |
| [Blossom](../zcash-tech/blossom) | 11 Aralık 2019 | 653,600 | 2bb40e60 | Daha hızlı bloklar, yaklaşık 75 saniye ve daha yüksek işlem kapasitesi |
| [Heartwood](../zcash-tech/heartwood) | 16 Temmuz 2020 | 903,000 | f5b9230b | Korumalı madencilik ödülleri ve daha hafif istemciler (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 Kasım 2020 | 1.046.400 | e9ff75a6 | Geliştirme Fonu, ilk yarılanma ve Sprout havuzunun aşamalı olarak devreden çıkarılması |
| [NU5](../zcash-tech/nu5) | 31 Mayıs 2022 | 1.687.104 | c2d6d0b4 | Halo 2 üzerindeki Orchard havuzu (güvene dayalı kurulum yok), birleşik adresler ve v5 işlemler |
| [NU6](../zcash-tech/nu6) | 23 Kasım 2024 | 2.726.400 | c8e71055 | Ertelenmiş Geliştirme Fonu Kilit Kasası ve geliştirme fonlarının yeni dağılımı |
| [NU6.1](../zcash-tech/nu6-1) | 24 Kasım 2025 | 3.146.400 | 4dec4df0 | Bu fonlamanın topluluk ve coin sahipleri tarafından yönetişimi |
| [NU6.2](../zcash-tech/nu6-2) | 3 Haziran 2026 | 3.364.600 | 5437f330 | Orchard devresini düzelten acil düzeltme |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 Temmuz 2026 | 3.428.143 | 37a5165b | Ironwood havuzu ve herkesin arzı denetlemesini sağlayan herkese açık bir turnike |
| [NU7](../zcash-tech/nu7) | 6 Kasım 2026 | 3.543.405 | 77190ad9 | 25 saniyelik bloklar (ZIP 218), NSM ücret geri dönüşümü (ZIP 235+237), Sprout emekliliği (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17 Aralık 2026 | 3.685.000 | 42e13092 | Bonsai imzalarıyla kuantum sonrası şeffaf adresler (ZIP 273+274), Sapling havuzuna yeni yatırma yapılamaması (ZIP 219), v7 işlemler (ZIP 248) |

</div>

<div className="md:hidden">

| Yükseltme | Etkinleşme (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Başlangıç: ilk korumalı havuz ve zk-SNARK özel işlem | 28 Ekim 2016<br />Blok başlangıç |
| [Overwinter](../zcash-tech/overwinter)<br />Güvenli yükseltmeleri mümkün kılan yeniden oynatma koruması, işlem sürümleme ve süre sonu | 26 Haziran 2018<br />Blok 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Telefonlarda ve donanım cüzdanlarında kullanılabilecek kadar hızlı, verimli korumalı işlemler | 29 Ekim 2018<br />Blok 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Daha hızlı bloklar, yaklaşık 75 saniye ve daha yüksek işlem kapasitesi | 11 Aralık 2019<br />Blok 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Korumalı madencilik ödülleri ve daha hafif istemciler (FlyClient) | 16 Temmuz 2020<br />Blok 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Geliştirme Fonu, ilk yarılanma ve Sprout havuzunun aşamalı olarak devreden çıkarılması | 18 Kasım 2020<br />Blok 1.046.400 |
| [NU5](../zcash-tech/nu5)<br />Halo 2 üzerindeki Orchard havuzu (güvene dayalı kurulum yok), birleşik adresler ve v5 işlemler | 31 Mayıs 2022<br />Blok 1.687.104 |
| [NU6](../zcash-tech/nu6)<br />Ertelenmiş Geliştirme Fonu Kilit Kasası ve geliştirme fonlarının yeni dağılımı | 23 Kasım 2024<br />Blok 2.726.400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Bu fonlamanın topluluk ve coin sahipleri tarafından yönetişimi | 24 Kasım 2025<br />Blok 3.146.400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Orchard devresini düzelten acil düzeltme | 3 Haziran 2026<br />Blok 3.364.600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Ironwood havuzu ve herkesin arzı denetlemesini sağlayan herkese açık bir turnike | 28 Temmuz 2026<br />Blok 3.428.143 |
| [NU7](../zcash-tech/nu7)<br />25 saniyelik bloklar (ZIP 218), NSM ücret geri dönüşümü (ZIP 235+237), Sprout emekliliği (ZIP 2003) | 6 Kasım 2026<br />Blok 3.543.405 |
| [NU8](../zcash-tech/nu8)<br />Bonsai imzalarıyla kuantum sonrası şeffaf adresler (ZIP 273+274), Sapling havuzuna yeni yatırma yapılamaması (ZIP 219), v7 işlemler (ZIP 248) | 17 Aralık 2026<br />Blok 3.685.000 |

</div>

Tarihler UTC'ye göre gösterilmiştir. Bazı gösterge panelleri bunları yerel saatte gösterir; blok ve an aynıdır. Her yükseltmenin sabit tetikleyicisi takvim tarihi değil, etkinleşme blok yüksekliğidir.

### NU8 durumu

NU8, Mainnet'te **3.685.000** yüksekliğinde etkinleşti ([ZIP 280](https://zips.z.cash/zip-0280), hâlâ Taslak) ve **17 Aralık 2026** tarihinde devreye girdi (03:33 UTC; ABD saat dilimlerinde 16 Aralık akşamı). Herkese açık Testnet'te daha önce, **4.726.000** yüksekliğinde devreye girmişti. NU8 Mainnet desteği olmayan düğüm sürümlerinin desteği etkinleşme yüksekliğinden önce sona erdi; nelerin değiştiği ve neleri yükseltmeniz gerektiği için [NU8 sayfasına](../zcash-tech/nu8) bakın. Konsensüs dal kimliği: `0x42E13092`.

## Ağ yükseltmesi nasıl çalışır

- **Etkinleşme yüksekliği.** Her yükseltme belirli bir blok yüksekliğinde devreye girer; böylece tüm düğümler kuralları aynı blokta değiştirir. Takvim tarihi, o bloğun ne zaman geleceğine dair yalnızca bir tahmindir.
- **Dal kimliği.** Her yükseltmenin, işlemlerin imzalandığı bir konsensüs dal kimliği vardır; bu nedenle bir yükseltme için oluşturulan işlem başka bir yükseltmede geçerli değildir ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Düğüm operatörleri yükseltme yapmalıdır.** Etkinleşmeden önce yükseltilmeyen bir düğüm eski kuralları izlemeyi sürdürür ve ağdan kopar. [Tam Düğümler](/zcash-tech/full-nodes) sayfasına bakın.
- **Çoğu kullanıcı yalnızca cüzdanını günceller.** Cüzdan uygulamaları yeni işlem kurallarını yönetir. Fonlarınız ve adresleriniz aynı kalır.
## NU7

NU7, Mainnet'te 6 Kasım 2026'da **3.543.405** blok yüksekliğinde etkinleşti ([ZIP 259](https://zips.z.cash/zip-0259)). Konsensüs dal kimliği `0x77190ad9`. Etkinleşmeden sonra Zincir'i takip etmek için bir düğümün Zebra 7.0.0 veya daha yenisine ya da Zakura 1.7.0 veya daha yenisine ihtiyacı vardır.

NU7 neleri devreye alıyor (ZIP 259):

- **25 saniyelik bloklar** ([ZIP 218](https://zips.z.cash/zip-0218)): 75 saniye yerine her 25 saniyede bir blok; her blokta ödülün üçte biri verilir. Günlük ihrac yaklaşık aynı kalır.
- **Ücretlerin kaldırılması ve Ağ Sürdürülebilirliği Mekanizması** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): Her bloğun işlem ücretlerinin %60'ı dolaşımdan çıkarılır ve 8.939.664. bloktan itibaren blok ödülleriyle yeniden verilecek bir bakiyede izlenir.
- **Sürüm 4 işlemler sona eriyor** ([ZIP 2003](https://zips.z.cash/zip-2003)). Bloklar artık Sprout JoinSplits işlemlerini de kabul etmez (ZIP 218).
- **Fonlama akışları** ([ZIP 214](https://zips.z.cash/zip-0214), 3. revizyon, [ZIP 2008](https://zips.z.cash/zip-2008)): İki geliştirme fonlama akışı, NU7 sonrası üçüncü yarılanmaya kadar uzatılır ve Zcash Community Grants akışına yeni bir alıcı eklenir.
- Blok başına korumalı işlem sınırları ve daha geniş bir zorluk ortalama penceresi (17'den 102 bloğa).

NU7, [Zcash Korumalı Varlıkları](/zcash-tech/zcash-shielded-assets) içermez: ZIP 259, ZIP 226 veya ZIP 227'yi listelemez. Yeni blok programının arkasındaki sayılar için [Zcash Parasal Politika](/start-here/zcash-monetary-policy) sayfasına bakın.
## NU8

NU8, Mainnet'te 17 Aralık 2026'da **3.685.000** blok yüksekliğinde etkinleşti ([ZIP 280](https://zips.z.cash/zip-0280)). Konsensüs dal kimliği `0x42E13092`. Herkese açık Testnet'te daha önce, **4.726.000** yüksekliğinde (11 Aralık 2026) devreye girdi.

NU8 neleri devreye alıyor (ZIP 280):

- **Bonsai şeffaf adresler** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): Yeni adres türüne gönderilen şeffaf coinler, bilinen kuantum saldırılarının kıramadığı karma tabanlı imzalarla harcanır. Eski şeffaf adresler bugün olduğu gibi çalışmaya devam eder.
- **Sapling havuzuna yeni değer girişi yok** ([ZIP 219](https://zips.z.cash/zip-0219)): Havuz yalnızca çıkışa açık hâle gelir. Mevcut Sapling coinler harcanabilir durumda kalır.
- **Genişletilebilir işlem biçimi v7** ([ZIP 248](https://zips.z.cash/zip-0248)), açıkça belirtilmiş ücretlerle ([ZIP 2002](https://zips.z.cash/zip-2002)); v5 ve v6 biçimleri geçerliliğini korur.
- **Fonlama** ([ZIP 1018](https://zips.z.cash/zip-1018)): Zcash Community Grants akışı, gelecekteki bir geliştirme ve hukuki savunma fonu için bir kilitli hesaba aktarılır.

Tüm adımları açıklayan rehber için [NU8, Sade Bir Dille](/zcash-tech/nu8) sayfasına bakın.
[Gizliliğin Evrimi](https://zechub.wiki/zcash-evolution) zaman çizelgesine ve tüm ayrıntılar için [ZIP 259](https://zips.z.cash/zip-0259) sayfasına bakın. Forum zaman çizelgesi: [NU7 Zaman Çizelgesi](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## İlgili Sayfalar

- [Zcash İyileştirme Önerileri](/guides/zcash-improvement-proposals): Her yükseltmeyi tanımlayan ZIP'ler
- [Zcash Parasal Politika](/start-here/zcash-monetary-policy): Blok programı, ihrac ve NU7 değişiklikleri
- [Tam Düğümler](/zcash-tech/full-nodes): Bir düğüm çalıştırın ve güncel tutun
- [Zcash Yönetişim](/zcash-community/zcash-governance): Yükseltmelerin nasıl önerilip karara bağlandığı
