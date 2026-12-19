<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# NU7

NU7, 6 Kasım 2026'da (02:34 UTC; ABD saat dilimlerinde 5 Kasım akşamı) Zcash Mainnet'te 3.543.405 numaralı blokta etkinleştirildi ve o zamandan beri yürürlükte.

> **Tarihsel kayıt.** Bu sayfada, NU7 6 Kasım 2026'da etkinleştirildiği zamanki hâliyle anlatılmaktadır. Sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

NU7, Zcash [ağ yükseltmesidir](../start-here/network-upgrades) ve [ZIP 259](https://zips.z.cash/zip-0259) tarafından devreye alınmıştır. Bloklar arasındaki süreyi 75 saniyeden 25 saniyeye düşürmüş, bir bloğa sığabilecek korumalı işlem sayısını sınırlandırmış, işlem ücretlerinin %60'ını dolaşımdan çıkararak gelecekteki madencilere yeniden verilebilmelerini sağlamış ve 4. sürüm işlemlerini geçersiz kılarak eski Sprout havuzunu kullanımdan kaldırmıştır. Yeni bir işlem biçimi getirmemiştir. Konsensüs dal kimliği `0x77190ad9` şeklindedir.

## Kısaca

| | |
|---|---|
| **Etkinleştirilme** | Mainnet'te 3.543.405 numaralı blok, 6 Kasım 2026, 02:34 UTC. Testnet'te 4.465.026 numaralı blok, 4 Ekim 2026 |
| **Devreye alan** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Konsensüs dal kimliği** | 77190ad9 |
| **Başlıca değişiklikler** | 25 saniyelik bloklar ([ZIP 218](https://zips.z.cash/zip-0218)), korumalı işlem sınırları, Ağ Sürdürülebilirliği Mekanizması ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), 4. sürüm işlemlerine izin verilmemesi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Blok sübvansiyonu** | Blok başına 0.52083333 ZEC; önceki değer 1.5625'ti. Günde yaklaşık 1.800 ZEC çıkarılmaya devam ediyor |
| **Ücretler** | Her bloğun ücretlerinin %60'ı dolaşımdan çıkar ve 8.939.664 numaralı bloktan itibaren madencilere yeniden verilir (Şubat 2031 civarında olması öngörülüyor) |
| **Sprout** | Harcanamaz; çünkü yalnızca 4. sürüm işlemleri bunu harcayabilir |
| **Yazılım** | Zebra 7.0.0 veya üzeri. NU7 desteği olan bir zcashd sürümü yok |

## Neden önemli?

NU7 öncesinde ilk onay için ortalama 75 saniye bekliyordunuz; bu süre bir mağaza kasası, borsa yatırması veya zincirler arası takas için uzundur. NU7 bu süreyi, daha fazla ZEC üretmeden yaklaşık 25 saniyeye indirdi: blok başına ödül üçte bire düşürüldüğü için günlük arz aynı kaldı. Ayrıca blok ödülleri azaldıktan sonra ağ güvenliğinin finansmanını sağlamayı amaçlayan bir mekanizma ekleyen ilk yükseltmedir.

Zcash hakkında yeni misiniz? Önce [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash) ile [Korumalı Havuzlar](../using-zcash/shielded-pools) sayfalarını okuyun, ardından buraya dönün.

## Görsel benzetme

Zinciri bir tren hattı olarak düşünün. NU7 öncesinde tren her 75 saniyede bir kalkıyor ve 2 MB'a sığabilecek kadar yolcu taşıyabiliyordu. NU7 ile trenler her 25 saniyede bir kalkıyor; günlük toplam aynı kalsın diye her makiniste eski ücretin üçte biri ödeniyor ve tek bir trenin denetlenmesinin çok uzun sürmemesi için en ağır yolculardan (korumalı işlemlerden) bir trene binebileceklerin sayısı sınırlandırılıyor.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 neleri değiştirdi?

### 25 saniyelik blok hedef aralığı (ZIP 218)

- Zorluk ayarlaması artık 75 saniye yerine **25 saniyede bir** blok hedefliyor; böylece bloklar üç kat daha sık geliyor.
- Blok sübvansiyonu üçte bire indirildi: Mevcut yarılanma döneminde blok başına **0.52083333 ZEC** (önceden 1.5625 ZEC idi). Günlük arz yaklaşık 1.800 ZEC seviyesinde kalıyor (günde 1.152 yerine 3.456 blok).
- Yarılanmalar yine dört yılda bir gerçekleşiyor. Bloklar daha hızlı geldiğinden, sonraki yarılanma 25 saniyelik aralıklarla Kasım 2028 sonlarında gerçekleşeceği öngörülen **6.132.390** numaralı bloğa taşındı (ZIP 259).
- Zorluk ortalaması penceresi 17'den **102 bloğa** çıkarıldı; böylece ayarlama yine benzer bir zaman aralığını kapsıyor.
- Varsayılan işlem sona erme süresi 40'tan **120 bloğa** çıkarıldı; böylece yaklaşık 50 dakika olarak kaldı.

### Korumalı işlem sınırları (ZIP 218)

Artık her blokta havuzlar arasında paylaşılan bir bütçe ve havuz başına sınırlar bulunuyor:

| Sınır | Blok başına |
|---|---|
| Havuzlar genelindeki tüm korumalı işlemler | 330 |
| Orchard işlemleri | 330 |
| Ironwood işlemleri | 330 |
| Sapling girdileri + çıktıları | 300 |
| Sprout JoinSplits | İzin verilmez |

NU7 öncesinde, 2 MB'lık dolu bir blokta havuz başına sınır olmaksızın yaklaşık 617 Orchard veya Ironwood işlemi ya da yaklaşık 2.107 Sapling çıktısı bulunabiliyordu. ZIP 218, yeni sınırları belirleyerek blok sayısı üç katına çıksa bile düğümler ve cüzdan eşitlemesi için en kötü durumun eskisinden daha iyi olmasını sağlıyor (örneğin hafif istemcilerin korumalı eşitlemesi için gereken azami bant genişliği günde yaklaşık 271 MB'tan 169 MB'a düşüyor). Buna karşılık Orchard protokolünün işlem hacmi iki kattan fazla artıyor (2 işlem eylemli işlemler için saniyede yaklaşık 2,9 işlemden 6,6 işleme).

### Ağ Sürdürülebilirliği Mekanizması (ZIP 235 + ZIP 237)

- **Ücretlerin dolaşımdan çıkarılması (ZIP 235):** Her bloktaki işlem ücretlerinin %60'ı dolaşımdan çıkarılır; kalan %40 ise önceki gibi madenciye gider. Yakımdan farklı olarak, dolaşımdan çıkarılan ZEC takip edilir ve daha sonra yeniden çıkarılabilir.
- **Yeniden çıkarım (ZIP 237):** Dolaşımdan çıkarılan ZEC, NSM Değer Bakiyesi adı verilen herkese açık konsensüs durumunda tutulur. Bu bakiye, NU7 döneminde madencilerin geçmişte talep etmediği değerle başlatılmıştır. **8.939.664** numaralı bloktan itibaren (Şubat 2031 civarında olması öngörülüyor) her blokta, normal yarılanma takvimine ek olarak bu bakiyenin sabit bir oranı çıkarılır.
- Arz üst sınırı yükselmez. Bakiye sıfıra indiğinde, çıkarım tam olarak eski yarılanma takvimine göre gerçekleşir.
- NU7, **[ZIP 233](https://zips.z.cash/zip-0233)** (kullanıcıların gönüllü olarak dolaşımdan çıkarım yapması) veya **[ZIP 234](https://zips.z.cash/zip-0234)**'ü (yarılanmaların yumuşak bir eğriyle değiştirilmesi) devreye **almadı**. Coinholder anketleri, yarılanmaları koruyan tasarımı ZIP 237'de tercih etti.
- Rakamlar (368.58 ZEC başlangıç bakiyesi, blok başına yeniden çıkarım oranı ve bunun neden 8.939.664 numaralı blokta başladığı) [Ağ Sürdürülebilirliği Mekanizması](./Network_Sustainability_Mechanism.md) sayfasında yer alıyor.

### 4. sürüm işlemlerine izin verilmiyor (ZIP 2003)

- NU7 tarihinden itibaren tüm 4. sürüm işlemleri geçersizdir: Yalnızca Sprout transferleri değil, şeffaf ve Sapling işlemleri de v4 biçiminde oluşturulmuşlarsa geçersizdir. 5. sürüm (NU5) ve 6. sürüm ([Ironwood](../zcash-tech/ironwood)) işlemleri değişmeden kalır.
- Sprout transferleri yalnızca v4 biçiminde bulunduğundan, [Sprout](../zcash-tech/sprout) havuzu artık harcanamaz. Bkz. [Fonları Kurtarma](../using-zcash/recovering-funds).

### Daha küçük değişiklikler

- Finansman akışlarının 25 saniyelik bloklarla çalışması için geliştirme fonu kurallarında yapılan düzenlemeler ([ZIP 207](https://zips.z.cash/zip-0207) 2. Revizyon, [ZIP 214](https://zips.z.cash/zip-0214) 3. Revizyon) ve finansman akışı adresleri listesindeki bir güncelleme ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7 düğümleri Mainnet'te **170190** ağ protokolü sürümünü duyurur ve etkinleştirme sonrasında eski eş bağlantılarını keser.

## NU7 neleri yapmadı?

- **Yeni bir işlem biçimi getirmedi.** NU7, Ironwood v6 işlemlerini kullanıma sunduktan hemen sonra cüzdanların ve ayrıştırıcıların bir geçiş daha yapmasını bilerek önledi.
- **Arz üst sınırını veya dört yıllık yarılanma düzenini değiştirmedi.**
- **Coinbase olgunlaşma süresini değiştirmedi.** Madencilikle elde edilen coinler harcanmadan önce yine 100 blok beklemek zorunda (artık yaklaşık 2 saat yerine 42 dakika).
- **Yeni bir korumalı havuz eklemedi.** Ironwood (NU6.3) en yeni havuz olmaya devam ediyor; Orchard ise Ironwood döneminden beri olduğu gibi yalnızca harcamaya açık durumda.

## Her grubun yapması gerekenler

- **Düğüm operatörleri:** [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) veya üzerini çalıştırın. Zebra 7, ilk başlatmada veritabanını v28 biçiminden v29'a geçirir ve Zebra 6.x v29'u okuyamaz; bu nedenle yükseltme yapmadan önce `state/v28` yedeğini alın. `zcashd` için NU7 sürümü yoktur (en son sürümü Haziran 2026 tarihli 6.20.0'dır); Zebra kitabındaki [zcashd API geçiş kılavuzu](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html), her `zcashd` RPC'sini Zebra, [Zallet](../zcash-tech/zallet) veya bunların yerine geçen yöntemle eşleştirir. Bkz. [Tam Düğümler](../zcash-tech/full-nodes) ve [Güçlendirilmiş Zebra kılavuzu](../guides/hardened-zebrad).
- **Cüzdanlar:** v4 işlemleri oluşturmayı bırakın, varsayılan 120 blokluk sona erme süresini kullanın, 3 blokluk dayanak derinliğini koruyun (artık yaklaşık 1,25 dakika) ve blok başına işlem sınırlarına uyun. Sınırları tek başına aşan bir işlem hiçbir zaman madenciliğe alınamaz.
- **Donanım cüzdanı kullanıcıları:** İmza cihazının da NU7 desteğine ihtiyacı vardır; yalnızca telefon veya masaüstü uygulamasının desteklemesi yeterli değildir. Keystone, etkinleştirmeden sonra Zcash işlemlerini, ürün yazılımı [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) sürümüne güncellenene kadar (11 Kasım 2026) imzalayamadı; bkz. [Keystone kılavuzu](../guides/keystone-zashi).
- **Borsalar ve ödeme hizmetleri:** Bir onay artık 25 saniye sürüyor; dolayısıyla aynı sayıda onay, sürenin üçte birinde alınabiliyor. Yatırma işlemlerinde gereken onay sayılarını alışkanlıkla eski değerlerinde tutmak yerine, istediğiniz süre ve güvenlik düzeyine göre yeniden değerlendirin.
- **Madenciler ve havuzlar:** Madencilik yazılımları ve şablonları yeni sübvansiyonu, ücret paylaşımını ve işlem sınırlarını kullanmalıdır; eski kurallarla oluşturulan bloklar reddedilir.

## Yaygın hatalar

- **“Eski düğümüm hâlâ çalışıyor, demek ki sorun yok.”** Yalnızca NU7 için ZIP 259, yükseltme öncesi yazılımın etkinleştirmeden önce kendini kapatmasını öngören olağan kuraldan muafiyet sağladı. 6.x sürümlü bir Zebra veya bir `zcashd` düğümü eski kurallarla çevrimiçi kalabilir ve sessizce gerçek Zincir'den kopabilir. Düğümünüzün 3.543.405'in üzerinde bir blok yüksekliği bildirdiğini ve bir blok gezginiyle eşleştiğini kontrol edin.
- **“Blokların hızlanması daha fazla ZEC çıkarıldığı anlamına gelir.”** Hayır. Blok başına sübvansiyon üçte bire indiğinden günlük çıkarım değişmedi.
- **“Ücretlerin %60'ı sonsuza dek yakılıyor.”** Hayır. NSM tarafından dolaşımdan çıkarılıyor ve daha sonra madencilere yeniden veriliyor; arz üst sınırı değişmedi.
- **“v4 değişikliğinden yalnızca Sprout kullanıcıları etkileniyor.”** Şeffaf ve Sapling işlemleri dâhil, hâlâ v4 işlemleri oluşturan her cüzdan veya betik çalışmayı durdurdu. Bekleyen v4 işlemleri etkinleştirme sırasında geçersiz oldu; bunları yeniden imzalamak tek başına geçerli hâle getiremez.
- **“Blok sayısına dayalı ayarlar değişmeden kalır.”** Bloklarla ölçülen her şey (onaylar, sona erme süreleri, kilit süreleri ve zaman aşımı süreleri) artık gerçek zamanla ölçüldüğünde üç kat daha hızlı geçer.

## Terimler sözlüğü

| Terim | Sade dille açıklaması |
|---|---|
| Blok hedef aralığı | Zorluk ayarlamasının hedeflediği bloklar arasındaki ortalama süre: NU7 tarihinden beri 25 saniye |
| Blok sübvansiyonu | Her blokta oluşturulan yeni ZEC; madenci ve geliştirme fonu akışları arasında paylaşılır |
| Korumalı işlem | Bir işlemdeki korumalı iş birimi (Orchard veya Ironwood işlemi ya da Sapling girdisi veya çıktısı) |
| Ağ Sürdürülebilirliği Mekanizması (NSM) | Ücretlerin bir bölümünü dolaşımdan çıkarıp gelecekteki madencilere yeniden veren kurallar |
| NSM Değer Bakiyesi | Dolaşımdan çıkarılmış ve yeniden verilmek üzere bekleyen ZEC için herkese açık, sürekli güncellenen toplam |
| 4. sürüm işlemi | Sapling dönemindeki işlem biçimi; NU7 tarafından geçersiz kılındı. v5 ve v6 geçerliliğini korur |
| Konsensüs dal kimliği | Bir dizi konsensüs kuralını tanımlayan sayı. İmzalar bu sayıyı içerdiğinden, eski kurallar için imzalanan işlem yeni kurallar altında geçersizdir |

## Sık sorulan sorular

<FaqItem q="NU7 ne zaman etkinleştirildi?">

Mainnet'te 6 Kasım 2026'da 02:34 UTC'de, 3.543.405 numaralı blokta. Testnet daha önce, 4 Ekim 2026'da 4.465.026 numaralı blokta etkinleştirildi.

</FaqItem>

<FaqItem q="Blok ödülü değişti mi?">

Blok başına evet: 1.5625 ZEC yerine 0.52083333 ZEC. Günlük toplamda hayır: Her iki durumda da yaklaşık 1.800 ZEC.

</FaqItem>

<FaqItem q="Sprout ZEC kayboldu mu?">

Artık aktarılamaz; çünkü Sprout harcamaları v4 işlemleri gerektiriyor ve bu işlemler artık geçersiz. Bunun pratikte ne anlama geldiğini [Fonları Kurtarma](../using-zcash/recovering-funds) sayfasında görebilirsiniz.

</FaqItem>

<FaqItem q="Yeni bir cüzdana ihtiyacım var mı?">

NU7 destekleyen bir cüzdan sürümüne ihtiyacınız var. ZecHub sitesinin [Cüzdanlar](../using-zcash/wallets) sayfasında hangi cüzdanların NU7 uyumlu olduğu gösteriliyor.

</FaqItem>

<FaqItem q="Ücretlerin yeniden çıkarılması ne zaman başlayacak?">

Blokların ortalama süresi 25 saniye olmaya devam ederse, Mainnet'te 8.939.664 numaralı blokta, Şubat 2031 civarında başlaması öngörülüyor.

</FaqItem>

<FaqItem q="NU7 neden yeni bir işlem biçimi kullanıma sunmadı?">

Ironwood v6 biçiminden hemen sonra cüzdanları ve ayrıştırıcıları ikinci bir geçişe zorlamamak için. Ayrıca ücret paylaşımı blok başına hesaplandığından yeni bir işlem alanına ihtiyaç yoktu.

</FaqItem>

## Bilginizi sınayın

1. NU7 sonrasında günlük ZEC çıkarımı neden aynı kalıyor?
2. Dolaşımdan çıkarılan ücretlerin %60'ına ne oluyor?
3. NU7 sonrasında Sprout fonları neden harcanamıyor?
4. Hiç yükseltilmemiş bir düğüm bu yükseltmede neden özellikle risklidir?

**Yanıtlar:** (1) Bloklar üç kat daha sık gelmeye başlarken blok başına sübvansiyon üçte bire düşürüldü; (2) NSM Değer Bakiyesi'ne ekleniyor ve 8.939.664 numaralı bloktan itibaren madencilere yeniden veriliyor; (3) Sprout harcamaları yalnızca NU7 tarafından geçersiz kılınan v4 biçiminde bulunuyor; (4) ZIP 259 otomatik kapanma kuralından muafiyet sağladı; dolayısıyla eski bir düğüm yanlış Zincir'de çalışmaya devam edebilir.

## Kaynaklar

- [ZIP 259: NU7 Ağ Yükseltmesinin](https://zips.z.cash/zip-0259) Devreye Alınması
- [ZIP 218: 25 Saniyelik Blok Hedef Aralığı](https://zips.z.cash/zip-0218)
- [ZIP 235: İşlem Ücretlerinin %60'ını Dolaşımdan Çıkarma](https://zips.z.cash/zip-0235)
- [ZIP 237: Ağ Sürdürülebilirliği Mekanizması: Yarılanmaları Koruyan Çıkarım](https://zips.z.cash/zip-0237)
- [ZIP 2003: 4. sürüm işlemlerine izin vermeme](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0 sürüm notları](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Topluluk Forumu: NU7 Zaman Çizelgesi](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## İlgili Sayfalar

| Sayfa | İlgili olma nedeni |
|---|---|
| [Ironwood](./Ironwood.md) | v6 işlemlerini kullanıma sunan serideki önceki yükseltme |
| [25 Saniyelik Blokların Gerçekte Neleri Değiştirdiği](../research/what-25-second-blocks-actually-change) | daha hızlı blok süresine daha yakından bakış |
| [Ağ Sürdürülebilirliği Mekanizması](./Network_Sustainability_Mechanism.md) | ücretlerin dolaşımdan çıkarılması ve yeniden verilmesinin NU7 etkinleştirmesiyle nasıl çalıştığı ve ilgili rakamlar |
| [Sprout](./Sprout.md) | kullanımdan kaldırılan havuz NU7 |
| [Fonları Kurtarma](../using-zcash/recovering-funds) | Sprout dondurmasının eski fonlar için ne anlama geldiği |
| [İşlemler](../using-zcash/transactions) | NU7 sonrasında sona erme süreleri ve onaylar |

---

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Ironwood](../zcash-tech/ironwood)
