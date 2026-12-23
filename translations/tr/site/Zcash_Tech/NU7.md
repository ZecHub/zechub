<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# NU7

NU7, Zcash Ana Ağı’nda 6 Kasım 2026’da (02:34 UTC; ABD saat dilimlerinde 5 Kasım akşamı) 3.543.405 numaralı blokta etkinleştirildi ve o zamandan beri çalışıyor.

> **Tarihsel kayıt.** Bu sayfa, NU7'ı 6 Kasım 2026'da etkinleştiği zamanki hâliyle açıklar. Daha sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

NU7, Zcash [ağ yükseltmesi](../start-here/network-upgrades) olup [ZIP 259](https://zips.z.cash/zip-0259) tarafından devreye alındı. Bloklar arasındaki süreyi 75 saniyeden 25 saniyeye indirdi, tek bir bloğa sığabilecek korumalı işlem sayısını sınırladı, işlem ücretlerinin %60'ını dolaşımdan çıkarmaya başlayarak gelecekteki madencilere yeniden verilebilmelerini sağladı ve 4. sürüm işlemleri geçersiz kılarak eski Sprout havuzunu kullanımdan kaldırdı. Yeni bir işlem biçimi sunmadı. Konsensüs dal kimliği `0x77190ad9`.

## Genel bakış

| | |
|---|---|
| **Etkinleşme** | Mainnet 3.543.405 numaralı blok, 6 Kasım 2026, 02:34 UTC. Testnet: 4.465.026 numaralı blok, 4 Ekim 2026 |
| **Devreye alan** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Konsensüs dal kimliği** | 77190ad9 |
| **Başlıca değişiklikler** | 25 saniyelik bloklar ([ZIP 218](https://zips.z.cash/zip-0218)), korumalı işlem sınırları, Ağ Sürdürülebilirlik Mekanizması ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), 4. sürüm işlemlerine izin verilmemesi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Blok sübvansiyonu** | Blok başına 0,52083333 ZEC; 1,5625'ten düştü. Günde hâlâ yaklaşık 1.800 ZEC çıkarılıyor |
| **Ücretler** | Her bloğun ücretlerinin %60'ı dolaşımdan çıkar ve 8.939.664 numaralı bloktan itibaren madencilere yeniden verilir (Şubat 2031 civarı öngörülüyor) |
| **Sprout** | Harcanamaz; çünkü yalnızca 4. sürüm işlemleri bunu harcayabilir |
| **Yazılım** | Zebra 7.0.0 veya üzeri. NU7 desteği olan bir zcashd sürümü yok |

## Neden önemli

NU7 öncesinde ilk onay için ortalama 75 saniye bekliyordunuz; bu, mağaza kasası, borsa yatırma işlemi veya zincirler arası takas için uzun bir süreydi. NU7 bu süreyi daha fazla ZEC çıkarmadan yaklaşık 25 saniyeye indirdi: blok başına ödül üçte bire düşürüldüğü için günlük çıkarım aynı kaldı. Ayrıca blok ödülleri azaldıktan sonra ağ güvenliğinin finansmanını hedefleyen bir mekanizma ekleyen ilk yükseltmedir.

Zcash dünyasında yeni misiniz? Buraya dönmeden önce [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash) ile [Korumalı Havuzlar](../using-zcash/shielded-pools) sayfalarından başlayın.

## Görsel benzetme

Zinciri bir tren hattı olarak düşünün. NU7 öncesinde her 75 saniyede bir tren kalkıyor ve 2 MB'a sığabilecek kadar yolcu taşıyabiliyordu. NU7 ile her 25 saniyede bir tren kalkıyor, her makiniste eski ücretin üçte biri ödeniyor ve böylece günlük toplam aynı kalıyor; ayrıca tek bir trenin kontrolünün fazla uzun sürmemesi için en ağır yolculardan (korumalı işlemler) trene binebileceklerin sayısına sınır konuyor.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 neleri değiştirdi

### 25 saniyelik blok hedef aralığı (ZIP 218)

- Zorluk ayarlaması artık her 75 saniyede bir yerine **25 saniyede bir** blok hedefliyor; böylece bloklar üç kat daha sık geliyor.
- Blok sübvansiyonu üçe bölündü: mevcut yarılanma döneminde blok başına **0,52083333 ZEC** (önceden 1,5625 ZEC). Günlük çıkarım yaklaşık 1.800 ZEC düzeyinde kalıyor (günde 1.152 yerine 3.456 blok).
- Yarılanmalar yine dört yılda bir gerçekleşiyor. Bloklar hızlandığı için bir sonraki yarılanma **6.132.390** numaralı bloğa taşındı; 25 saniyelik aralıklarla Kasım 2028 sonlarında gerçekleşmesi öngörülüyor (ZIP 259).
- Zorluk ortalama penceresi 17'den **102 bloğa** çıkarıldı; böylece ayarlama hâlâ benzer bir zaman aralığını dikkate alıyor.
- Varsayılan işlem sona erme süresi 40'tan **120 bloğa** çıkarıldı; bu süre yaklaşık 50 dakika olarak kalıyor.

### Korumalı işlem sınırları (ZIP 218)

Her blokta artık ortak bir bütçe ve havuz başına sınırlar var:

| Sınır | Blok başına |
|---|---|
| Havuzlar genelindeki tüm korumalı işlemler | 330 |
| Orchard işlemleri | 330 |
| Ironwood işlemleri | 330 |
| Sapling girdileri + çıktıları | 300 |
| Sprout JoinSplits | İzin verilmiyor |

NU7 öncesinde, 2 MB'lık dolu bir blok yaklaşık 617 Orchard veya Ironwood işlemi ya da yaklaşık 2.107 Sapling çıktısı içerebiliyor ve havuz başına sınır bulunmuyordu. ZIP 218, yeni sınırları belirleyerek üç kat daha fazla blok gelse bile düğümlerin ve cüzdan senkronizasyonunun en kötü durumunu öncekinin altına indiriyor (örneğin hafif istemci korumalı senkronizasyon bant genişliği günde yaklaşık 271 MB'tan 169 MB'a düşüyor); aynı zamanda Orchard protokolünün işlem hacmi iki kattan fazla artıyor (2 işlemli işlemlerde saniyede yaklaşık 2,9'dan 6,6 işleme).

### Ağ Sürdürülebilirlik Mekanizması (ZIP 235 + ZIP 237)

- **Ücretlerin dolaşımdan çıkarılması (ZIP 235):** Her bloktaki işlem ücretlerinin %60'ı dolaşımdan çıkarılır; kalan %40'ı eskisi gibi madenciye gider. Yakımın aksine, çıkarılan ZEC izlenir ve daha sonra yeniden çıkarılabilir.
- **Yeniden çıkarım (ZIP 237):** Çıkarılan ZEC, NSM Değer Bakiyesi adı verilen kamusal konsensüs durumunda tutulur. Bu bakiye, NU7 sırasında madencilerin talep etmeden bıraktığı değerle başlatıldı. 8.939.664 numaralı bloktan itibaren (Şubat 2031 civarı öngörülüyor) her blokta bu bakiyenin sabit bir kısmı olağan yarılanma programına ek olarak çıkarılır.
- Arz üst sınırı yükselmez. Bakiye sıfırlandığında çıkarım, eski yarılanma programıyla tamamen aynı olur.
- NU7, [ZIP 233](https://zips.z.cash/zip-0233)'ü (kullanıcıların gönüllü olarak dolaşımdan çıkarması) veya [ZIP 234](https://zips.z.cash/zip-0234)'ü (yarılanmaları yumuşak bir eğriyle değiştirme) **devreye almadı**. Coinholder anketlerinde ZIP 237'de yarılanmayı koruyan tasarım seçildi.
- Sayılar (368,58 ZEC başlangıç bakiyesi, blok başına yeniden çıkarım oranı, 8.939.664 numaralı blokta başlamasının nedeni) [Ağ Sürdürülebilirlik Mekanizması](./Network_Sustainability_Mechanism.md) sayfasında yer alıyor.

### 4. sürüm işlemlerine izin verilmemesi (ZIP 2003)

- NU7 itibarıyla tüm 4. sürüm işlemleri geçersizdir: yalnızca Sprout transferleri değil, v4 biçiminde oluşturulmuş şeffaf işlemler ve Sapling işlemleri de geçersizdir. 5. sürüm (NU5) ve 6. sürüm ([Ironwood](../zcash-tech/ironwood)) işlemleri değişmedi.
- Sprout transferleri yalnızca v4 biçiminde bulunur; bu nedenle [Sprout](../zcash-tech/sprout) havuzu artık harcanamaz. Bkz. [Fonları Kurtarma](../using-zcash/recovering-funds).

### Daha küçük değişiklikler

- Geliştirme fonu kurallarında 25 saniyelik bloklara uyum için yapılan düzenlemeler ([ZIP 207](https://zips.z.cash/zip-0207) Revizyon 2, [ZIP 214](https://zips.z.cash/zip-0214) Revizyon 3) ve fon akışı adres listesinde güncelleme ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7 düğümleri Mainnet'te 170190 numaralı ağ protokolü sürümünü duyurur ve etkinleşmeden sonra eski eşlerin bağlantısını keser.

## NU7 neleri yapmadı

- **Yeni işlem biçimi yok.** NU7, Ironwood v6 işlemlerini tanıttıktan hemen sonra cüzdan ve ayrıştırıcıları yeniden taşımak zorunda bırakmamak için bunu özellikle yapmadı.
- **Arz üst sınırı veya dört yıllık yarılanma düzeni değişmedi.**
- **Coinbase olgunlaşma süresi değişmedi.** Madencilikle çıkarılan coinler harcanabilmeden önce hâlâ 100 blok beklemeli (artık yaklaşık 2 saat yerine 42 dakika).
- **Yeni korumalı havuz yok.** Ironwood (NU6.3) en yeni havuz olarak kalıyor; Orchard, Ironwood'ten beri olduğu gibi yalnızca harcama için kullanılabiliyor.

## Her grubun yapması gerekenler

- **Düğüm operatörleri:** [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) veya üzerini çalıştırın. Zebra 7, ilk başlatmada veritabanını v28 biçiminden v29'a taşır; Zebra 6.x v29'u okuyamaz, bu yüzden yükseltmeden önce `state/v28` yedeğini alın. `zcashd` için bir NU7 sürümü yok (en son sürümü Haziran 2026 tarihli 6.20.0); Zebra kitabındaki [zcashd API geçiş kılavuzu](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html), her `zcashd` RPC'sini Zebra, [Zallet](../zcash-tech/zallet) veya onun yerine geçen yönteme eşler. Bkz. [Tam Düğümler](../zcash-tech/full-nodes) ve [Güçlendirilmiş Zebra kılavuzu](../guides/hardened-zebrad).
- **Cüzdanlar:** v4 işlemleri oluşturmayı bırakın, varsayılan 120 blok sona erme süresini kullanın, 3 blokluk sabitleme derinliğini koruyun (artık yaklaşık 1,25 dakika) ve blok başına işlem sınırlarına uyun. Tek başına bir sınırı aşan işlem hiçbir zaman madenciliğe alınamaz.
- **Donanım cüzdanı kullanıcıları:** imza aygıtının da NU7 desteğine ihtiyacı vardır; yalnızca telefon veya masaüstü uygulamasının desteklemesi yetmez. Keystone, etkinleşmeden sonra aygıt yazılımı [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 Kasım 2026) sürümüne kadar Zcash işlemlerini imzalayamadı; bkz. [Keystone kılavuzu](../guides/keystone-zashi).
- **Borsalar ve ödeme hizmetleri:** Onay artık 25 saniyede geliyor; dolayısıyla aynı sayıda onay sürenin üçte birini kapsıyor. Alışkanlıkla eski sayıyı korumak yerine, yatırma onayı sayılarını istediğiniz süre ve güvenlik düzeyine göre yeniden değerlendirin.
- **Madenciler ve havuzlar:** Madencilik yazılımı ve şablonları yeni sübvansiyonu, ücret paylaşımını ve işlem sınırlarını kullanmalıdır; eski kurallara göre oluşturulan bloklar reddedilir.

## Yaygın hatalar

- **“Eski düğümüm hâlâ çalışıyor, demek ki sorun yok.”** Yalnızca NU7 için ZIP 259, yükseltme öncesi yazılımın etkinleşmeden önce kendini kapatmasını gerektiren olağan kuraldan muafiyet tanıdı. 6.x sürümlü bir Zebra veya `zcashd` düğümü eski kurallarla çevrimiçi kalabilir ve sessizce gerçek Zincir'den ayrılabilir. Düğümünüzün 3.543.405'in üzerindeki bir yüksekliği bildirdiğini ve bir blok gezginiyle eşleştiğini kontrol edin.
- **“Daha hızlı bloklar daha fazla ZEC çıkarıldığı anlamına gelir.”** Hayır. Blok başına sübvansiyon üçte bire düştü, dolayısıyla günlük çıkarım değişmedi.
- **“Ücretlerin %60'ı sonsuza dek yakılıyor.”** Hayır. NSM tarafından dolaşımdan çıkarılıyor ve daha sonra madencilere yeniden veriliyor; arz üst sınırı değişmedi.
- **“v4 değişikliği yalnızca Sprout kullanıcılarını etkiliyor.”** Şeffaf işlemler ve Sapling işlemleri dahil v4 işlemleri üretmeye devam eden tüm cüzdan veya betikler çalışmayı durdurdu. Bekleyen v4 işlemleri etkinleşme anında geçersiz oldu; yalnızca yeniden imzalamak bunları geçerli kılamaz.
- **“Blok sayısına dayalı ayarlar aynı kalır.”** Bloklarla ölçülen her şey (onaylar, sona erme, kilit süreleri, zaman aşımları) gerçek zamanda artık üç kat hızlı gerçekleşiyor.

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Blok hedef aralığı | Zorluk ayarlamasının hedeflediği bloklar arasındaki ortalama süre: NU7'ten beri 25 saniye |
| Blok sübvansiyonu | Her blokta oluşturulan yeni ZEC; madenci ve geliştirme fonu akışları arasında paylaşılır |
| Korumalı işlem | Bir işlemdeki korumalı iş birimi (Orchard veya Ironwood işlemi ya da bir Sapling girdisi veya çıktısı) |
| Ağ Sürdürülebilirlik Mekanizması (NSM) | Ücretlerin bir kısmını dolaşımdan çıkaran ve gelecekteki madencilere yeniden veren kurallar |
| NSM Değer Bakiyesi | Dolaşımdan çıkarılmış ve yeniden verilmek üzere bekleyen ZEC toplamının kamusal kaydı |
| 4. sürüm işlemi | Sapling döneminden kalma, NU7 ile geçersiz kılınan işlem biçimi; v5 ve v6 geçerliliğini koruyor |
| Konsensüs dal kimliği | Bir dizi konsensüs kuralını tanımlayan sayı; imzalar bu kimliğe bağlanır, dolayısıyla eski kurallar için imzalanmış bir işlem yeni kurallara göre geçersizdir |

## Sık sorulan sorular

<FaqItem q="NU7 ne zaman etkinleşti?">

Mainnet'te 6 Kasım 2026'da 02:34 UTC'de, 3.543.405 numaralı blokta etkinleşti. Testnet daha önce, 4 Ekim 2026'da 4.465.026 numaralı blokta etkinleşmişti.

</FaqItem>

<FaqItem q="Blok ödülü değişti mi?">

Blok başına evet: 1,5625 ZEC yerine 0,52083333 ZEC. Günlük hayır: her iki durumda da yaklaşık 1.800 ZEC.

</FaqItem>

<FaqItem q="Sprout ZEC artık yok mu?">

Sprout harcamaları v4 işlemi gerektiriyor ve bunlar artık geçersiz olduğu için artık taşınamaz. Bunun uygulamada ne anlama geldiği için [Fonları Kurtarma](../using-zcash/recovering-funds) sayfasına bakın.

</FaqItem>

<FaqItem q="Yeni bir cüzdana ihtiyacım var mı?">

NU7'i destekleyen bir cüzdan sürümüne ihtiyacınız var. ZecHub'ın [Cüzdanlar](../using-zcash/wallets) sayfasında hangi cüzdanların NU7 uyumlu olduğu gösteriliyor.

</FaqItem>

<FaqItem q="Ücretlerin yeniden çıkarımı ne zaman başlıyor?">

Mainnet'te 8.939.664 numaralı blokta; bloklar ortalama 25 saniye arayla gelmeye devam ederse Şubat 2031 civarında başlaması öngörülüyor.

</FaqItem>

<FaqItem q="NU7 neden yeni bir işlem biçimini atladı?">

Ironwood'ın v6 biçiminden hemen sonra cüzdanları ve ayrıştırıcıları ikinci bir geçişe zorlamamak ve ücret paylaşımı blok başına hesaplandığından yeni bir işlem alanı gerekmemesi için.

</FaqItem>

## Anladıklarınızı kontrol edin

1. NU7 sonrasında günlük ZEC çıkarımı neden aynı kalıyor?
2. Dolaşımdan çıkarılan ücretlerin %60'ına ne oluyor?
3. NU7 sonrasında Sprout fonları neden harcanamıyor?
4. Hiç yükseltilmemiş bir düğüm bu yükseltmede neden özellikle riskli?

**Yanıtlar:** (1) Bloklar üç kat daha sık gelirken blok başına sübvansiyon üçte bire düşürüldü; (2) NSM Değer Bakiyesine ekleniyor ve 8.939.664 numaralı bloktan itibaren madencilere yeniden veriliyor; (3) Sprout harcamaları yalnızca NU7'ın geçersiz kıldığı v4 biçiminde bulunuyor; (4) ZIP 259 otomatik kapanma kuralından muafiyet tanıdı, bu yüzden eski bir düğüm yanlış Zincir'de çalışmayı sürdürebilir.

## Kaynaklar

- [ZIP 259: NU7 Ağ Yükseltmesinin](https://zips.z.cash/zip-0259) devreye alınması
- [ZIP 218: 25 saniyelik blok hedef aralığı](https://zips.z.cash/zip-0218)
- [ZIP 235: İşlem ücretlerinin %60'ını dolaşımdan çıkar](https://zips.z.cash/zip-0235)
- [ZIP 237: Ağ Sürdürülebilirlik Mekanizması: Yarılanmayı koruyan çıkarım](https://zips.z.cash/zip-0237)
- [ZIP 2003: 4. sürüm işlemlerine izin verme](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0 sürüm notları](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Topluluk Forumu: NU7 Zaman çizelgesi](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## İlgili sayfalar

| Sayfa | İlgili olma nedeni |
|---|---|
| [Ironwood](./Ironwood.md) | serideki önceki yükseltme; v6 işlemlerini tanıttı |
| [25 Saniyelik Bloklar Gerçekte Neleri Değiştiriyor](../research/what-25-second-blocks-actually-change) | daha hızlı blok süresine daha yakından bakış |
| [Ağ Sürdürülebilirlik Mekanizması](./Network_Sustainability_Mechanism.md) | ücretlerin dolaşımdan çıkarılması ve yeniden çıkarımın NU7 etkinleşme sırasında nasıl çalıştığı ve sayılar |
| [Sprout](./Sprout.md) | kullanımdan kaldırılan havuz NU7 |
| [Fonları Kurtarma](../using-zcash/recovering-funds) | Sprout dondurmasının eski fonlar için ne anlama geldiği |
| [İşlemler](../using-zcash/transactions) | NU7 sonrasında sona erme ve onaylar |

---

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Ironwood](../zcash-tech/ironwood)
