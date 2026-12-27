<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# NU7

NU7, 6 Kasım 2026'da (02:34 UTC; ABD saat dilimlerinde 5 Kasım akşamı) Zcash Mainnet'te 3.543.405 numaralı blokta etkinleşti ve o zamandan beri yayında.

> **Tarihsel kayıt.** Bu sayfa, NU7'i 6 Kasım 2026'da etkinleştiği zamanki hâliyle açıklamaktadır. Daha sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

NU7, Zcash [ağ yükseltmesi](../start-here/network-upgrades) olup [ZIP 259](https://zips.z.cash/zip-0259) tarafından devreye alındı. Bloklar arasındaki süreyi 75 saniyeden 25 saniyeye indirdi, bir bloğa sığabilecek korumalı eylem sayısını sınırladı, gelecekteki madencilere yeniden verilebilmesi için işlem ücretlerinin %60'ını dolaşımdan çıkarmaya başladı ve 4. sürüm işlemlerini geçersiz kılarak eski Sprout havuzunu kullanımdan kaldırdı. Yeni bir işlem biçimi sunmadı. Konsensüs dal kimliği `0x77190ad9`.

## Kısaca

| | |
|---|---|
| **Etkinleşme** | Mainnet 3.543.405 numaralı blok, 6 Kasım 2026, 02:34 UTC. Testnet: 4.465.026 numaralı blok, 4 Ekim 2026 |
| **Devreye alan** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Konsensüs dal kimliği** | 77190ad9 |
| **Başlıca değişiklikler** | 25 saniyelik bloklar ([ZIP 218](https://zips.z.cash/zip-0218)), korumalı eylem sınırları, Ağ Sürdürülebilirlik Mekanizması ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), 4. sürüm işlemlere izin verilmemesi ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Blok sübvansiyonu** | Blok başına 0,52083333 ZEC; önceki değer 1,5625'ti. Günde yaklaşık 1.800 ZEC hâlâ veriliyor |
| **Ücretler** | Her bloğun ücretlerinin %60'ı dolaşımdan çıkar ve 8.939.664 numaralı bloktan itibaren madencilere yeniden verilir (tahminen Şubat 2031 civarında) |
| **Sprout** | Harcanamaz; çünkü onu yalnızca 4. sürüm işlemler harcayabilir |
| **Yazılım** | Zebra 7.0.0 veya üzeri. NU7 desteği olan bir zcashd sürümü yok |

## Neden önemli

NU7 öncesinde ilk onay için ortalama 75 saniye bekliyordunuz; bu, bir mağaza kasası, borsa yatırımı veya zincirler arası takas için yavaştı. NU7 bu süreyi daha fazla ZEC basmadan yaklaşık 25 saniyeye indirdi: blok başına ödül üçte bire düşürüldü, böylece günlük arz aynı kaldı. Ayrıca blok ödülleri azaldıktan sonra ağ güvenliğinin finansmanını hedefleyen bir mekanizma ekleyen ilk yükseltmedir.

Zcash'te yeni misiniz? Önce [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash) ile [Korumalı Havuzlar](../using-zcash/shielded-pools) sayfalarını okuyup sonra buraya dönün.

## Görsel benzetme

Zinciri bir tren hattı gibi düşünün. NU7 öncesinde her 75 saniyede bir tren kalkıyor ve 2 MB'a sığan kadar yolcu taşıyabiliyordu. NU7 ise her 25 saniyede bir tren kaldırıyor, günlük toplam aynı kalsın diye her makiniste eski ücretin üçte birini ödüyor ve tek bir trenin denetiminin fazla uzun sürmemesi için en ağır yolculardan (korumalı eylemler) bir trene binebileceklerin sayısını sınırlıyor.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 neleri değiştirdi

### 25 saniyelik blok hedef aralığı (ZIP 218)

- Zorluk ayarı artık 75 saniye yerine her **25 saniyede** bir blok hedefliyor; böylece bloklar üç kat daha sık geliyor.
- Blok sübvansiyonu üçte bire indirildi: Mevcut yarılanma döneminde blok başına **0,52083333 ZEC** (önceden 1,5625 ZEC). Günlük arz yaklaşık 1.800 ZEC olarak kalıyor (günde 1.152 yerine 3.456 blok).
- Yarılanmalar hâlâ dört yılda bir gerçekleşiyor. Bloklar daha hızlı geldiği için sonraki yarılanma **6.132.390** numaralı bloğa taşındı; 25 saniyelik aralıkla tahminen Kasım 2028'in sonlarında gerçekleşecek (ZIP 259).
- Zorluk ortalama penceresi 17 bloktan **102 bloğa** çıkarıldı; böylece ayarlama hâlâ benzer uzunlukta bir zaman aralığını değerlendiriyor.
- Varsayılan işlem sona erme süresi 40 bloktan **120 bloğa** çıkarıldı; bu, süreyi yaklaşık 50 dakikada tutuyor.

### Korumalı eylem sınırları (ZIP 218)

Artık her blokta havuzlar arasında paylaşılan bir bütçe ve havuz başına sınırlar var:

| Sınır | Blok başına |
|---|---|
| Havuzlar genelindeki tüm korumalı eylemler | 330 |
| Orchard eylemleri | 330 |
| Ironwood eylemleri | 330 |
| Sapling girdileri + çıktıları | 300 |
| Sprout JoinSplits | izin verilmiyor |

NU7 öncesinde, 2 MB'lık tam bir blokta yaklaşık 617 Orchard veya Ironwood eylem ya da yaklaşık 2.107 Sapling çıktısı bulunabiliyor ve havuz başına herhangi bir sınır uygulanmıyordu. ZIP 218, yeni sınırları belirleyerek blok sayısı üç katına çıksa bile düğümler ve cüzdan eşitlemesi için en kötü durumun öncekinden daha iyi olmasını sağlıyor (örneğin, hafif istemciyle korumalı eşitleme için azami bant genişliği günde yaklaşık 271 MB'tan 169 MB'a düşüyor); aynı zamanda Orchard protokolü aktarım kapasitesi iki katından fazla artıyor (2 eylemli işlemlerde saniyede yaklaşık 2,9 işlemden 6,6 işleme).

### Ağ Sürdürülebilirlik Mekanizması (ZIP 235 + ZIP 237)

- **Ücretlerin çıkarılması (ZIP 235):** Her bloktaki işlem ücretlerinin %60'ı dolaşımdan çıkarılır; kalan %40'ı önceki gibi madenciye gider. Yakımdan farklı olarak, çıkarılan ZEC izlenir ve daha sonra yeniden verilebilir.
- **Yeniden verme (ZIP 237):** Çıkarılan ZEC, NSM Değer Bakiyesi adı verilen açık konsensüs durumunda tutulur. Bu bakiye, NU7'te madencilerin geçmişte talep etmediği değerle oluşturuldu. 8.939.664 numaralı bloktan itibaren (tahminen Şubat 2031 civarında) her blokta, normal yarılanma takvimine ek olarak bu bakiyenin sabit bir bölümü verilir.
- Arz üst sınırı yükselmez. Bakiye sıfırlandığında verilen miktar eski yarılanma takvimiyle tam olarak aynı olur.
- NU7, [ZIP 233](https://zips.z.cash/zip-0233) (kullanıcıların gönüllü olarak dolaşımdan çıkarma yapması) veya [ZIP 234](https://zips.z.cash/zip-0234) (yarılanmaları yumuşak bir eğriyle değiştirme) önerilerini **devreye almadı**. Coinholder anketlerinde ZIP 237'de yarılanma takvimini koruyan tasarım seçildi.
- Rakamlar (368,58 ZEC başlangıç bakiyesi, blok başına yeniden verme oranı ve 8.939.664 numaralı blokta başlamasının nedeni) [Ağ Sürdürülebilirlik Mekanizması](./Network_Sustainability_Mechanism.md) sayfasında yer alıyor.

### 4. sürüm işlemlere izin verilmiyor (ZIP 2003)

- NU7 itibarıyla tüm 4. sürüm işlemler geçersizdir: Yalnızca Sprout transferleri değil, v4 biçiminde oluşturulmuş yalnızca şeffaf ve Sapling işlemleri de. 5. sürüm (NU5) ve 6. sürüm ([Ironwood](../zcash-tech/ironwood)) işlemler değişmeden kalır.
- Sprout transferleri yalnızca v4 biçiminde bulunur; bu nedenle [Sprout](../zcash-tech/sprout) havuzu artık harcanamaz. Bkz. [Fonları Kurtarma](../using-zcash/recovering-funds).

### Küçük değişiklikler

- Geliştirme fonu kurallarında yapılan, finansman akışlarının 25 saniyelik bloklarla uyumlu çalışmasını sağlayan düzenlemeler ([ZIP 207](https://zips.z.cash/zip-0207) Revizyon 2, [ZIP 214](https://zips.z.cash/zip-0214) Revizyon 3) ve finansman akışı adres listesinin güncellenmesi ([ZIP 2008](https://zips.z.cash/zip-2008)).
- NU7 düğümleri Mainnet'te ağ protokolü sürümü **170190** olarak duyurur ve etkinleşmeden sonra eski eşlerin bağlantısını keser.

## NU7 neleri yapmadı

- **Yeni bir işlem biçimi yok.** NU7, Ironwood v6 işlemlerini kullanıma sunduktan hemen sonra cüzdan ve ayrıştırıcıları yeniden geçişe zorlamamayı bilinçli olarak tercih etti.
- **Arz üst sınırı veya dört yıllık yarılanma ritminde değişiklik yok.**
- **Coinbase olgunluk süresinde değişiklik yok.** Madencilikle elde edilen coin'ler harcanmadan önce hâlâ 100 blok beklemeli (artık yaklaşık 2 saat yerine 42 dakika).
- **Yeni korumalı havuz yok.** Ironwood (NU6.3) en yeni havuz olarak kalıyor; Orchard, Ironwood'ten beri olduğu gibi yalnızca harcama için kullanılabiliyor.

## Her grubun yapması gerekenler

- **Düğüm işletmecileri:** [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) veya üzeri sürümü çalıştırın. Zebra 7, ilk başlatmada veritabanını v28 biçiminden v29'a geçirir ve Zebra 6.x v29'u okuyamaz; bu nedenle yükseltmeden önce `state/v28` yedeğini alın. `zcashd` için NU7 sürümü yoktur (en son sürümü Haziran 2026 tarihli 6.20.0'dır); Zebra kitabındaki [zcashd API geçiş kılavuzu](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html), her `zcashd` RPC'sini Zebra, [Zallet](../zcash-tech/zallet) veya onun yerine geçen yönteme eşler. Bkz. [Tam Düğümler](../zcash-tech/full-nodes) ve [Güvenliği Sıkılaştırılmış Zebra kılavuzu](../guides/hardened-zebrad).
- **Cüzdanlar:** v4 işlemler oluşturmayı bırakın, 120 blokluk varsayılan sona erme süresini kullanın, 3 blokluk sabitleme derinliğini koruyun (artık yaklaşık 1,25 dakika) ve blok başına eylem sınırlarına uyun. Sınırı tek başına aşan bir işlem asla madenciliği yapılamaz.
- **Donanım cüzdanı kullanıcıları:** İmzalama aygıtının da NU7 desteği olmalı; yalnızca telefon veya masaüstü uygulamasının desteklemesi yetmez. Keystone, aygıt yazılımı [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) sürümüne (11 Kasım 2026) kadar etkinleşme sonrasında Zcash işlemlerini imzalayamadı; bkz. [Keystone kılavuzu](../guides/keystone-zashi).
- **Borsalar ve ödeme hizmetleri:** Bir onay artık 25 saniye sürüyor; dolayısıyla aynı sayıda onay toplam sürenin üçte birini kapsıyor. Alışkanlıkla eski sayıyı korumak yerine, yatırma onay sayılarını istediğiniz süre ve güvenlik düzeyine göre yeniden değerlendirin.
- **Madenciler ve havuzlar:** Madencilik yazılımı ve şablonları yeni sübvansiyonu, ücret paylaşımını ve eylem sınırlarını kullanmalıdır; eski kurallara göre oluşturulan bloklar reddedilir.

## Yaygın hatalar

- **“Eski düğümüm hâlâ çalışıyor, demek ki sorun yok.”** Yalnızca NU7 için ZIP 259, yükseltme öncesi yazılımın etkinleşmeden önce kendini kapatması yönündeki olağan kuraldan muafiyet sağladı. 6.x sürümlü bir Zebra veya `zcashd` düğümü eski kurallarla çevrimiçi kalıp gerçek Zincir'den sessizce kopabilir. Düğümünüzün 3.543.405'ten daha yüksek bir blok yüksekliği bildirdiğini ve bir blok gezginiyle eşleştiğini kontrol edin.
- **“Daha hızlı bloklar daha fazla ZEC basıldığı anlamına gelir.”** Hayır. Blok başına sübvansiyon üçte bire düştü; dolayısıyla günlük arz değişmedi.
- **“Ücretlerin %60'ı sonsuza dek yakılıyor.”** Hayır. Ücretler dolaşımdan çıkarılır ve daha sonra NSM tarafından madencilere yeniden verilir; arz üst sınırı değişmez.
- **“v4 değişikliği yalnızca Sprout kullanıcılarını etkiliyor.”** Şeffaf işlemlerle sınırlı olanlar ve Sapling işlemleri de dahil olmak üzere, hâlâ v4 işlemleri üreten tüm cüzdan veya betikler çalışmayı durdurdu. Bekleyen v4 işlemleri etkinleşme anında geçersiz hâle geldi ve yalnızca yeniden imzalamak bunları geçerli kılamaz.
- **“Blok sayısına dayalı ayarlar aynı kalır.”** Bloklarla ölçülen her şey (onaylar, sona erme süreleri, kilit süreleri, zaman aşımları) artık gerçek zamanda üç kat daha hızlı ilerler.

## Sözlük

| Terim | Sade anlamı |
|---|---|
| Blok hedef aralığı | Zorluk ayarının hedeflediği bloklar arasındaki ortalama süre: NU7'ten beri 25 saniye |
| Blok sübvansiyonu | Her blokta oluşturulan yeni ZEC; madenci ve geliştirme fonu akışları arasında paylaştırılır |
| Korumalı eylem | Bir işlemdeki korumalı iş birimi (bir Orchard veya Ironwood eylemi ya da bir Sapling girdisi veya çıktısı) |
| Ağ Sürdürülebilirlik Mekanizması (NSM) | Ücretlerin bir bölümünü dolaşımdan çıkarıp gelecekteki madencilere yeniden veren kurallar |
| NSM Değer Bakiyesi | Dolaşımdan çıkarılan ve yeniden verilmek üzere bekleyen ZEC miktarının kamuya açık toplamı |
| 4. sürüm işlemi | Sapling'deki işlem biçimi; NU7 tarafından geçersiz kılındı. v5 ve v6 geçerliliğini korur |
| Konsensüs dal kimliği | Bir dizi konsensüs kuralını tanımlayan sayı; imzalar bu sayıya bağlanır, dolayısıyla eski kurallar için imzalanmış bir işlem yeni kurallara göre geçersizdir |

## Sık sorulan sorular

<FaqItem q="NU7 ne zaman etkinleşti?">

Mainnet'te 6 Kasım 2026'da 02:34 UTC'de, 3.543.405 numaralı blokta etkinleşti. Testnet daha önce, 4 Ekim 2026'da 4.465.026 numaralı blokta etkinleşti.

</FaqItem>

<FaqItem q="Blok ödülü değişti mi?">

Blok başına evet: 1,5625 ZEC yerine 0,52083333 ZEC. Günlük hayır: Her iki durumda da yaklaşık 1.800 ZEC.

</FaqItem>

<FaqItem q="Sprout ZEC'im gitti mi?">

Artık taşınamaz; çünkü Sprout harcamaları v4 işlemleri gerektirir ve bunlar artık geçersizdir. Bunun uygulamada ne anlama geldiği için [Fonları Kurtarma](../using-zcash/recovering-funds) sayfasına bakın.

</FaqItem>

<FaqItem q="Yeni bir cüzdana ihtiyacım var mı?">

NU7 destekleyen bir cüzdan sürümüne ihtiyacınız var. ZecHub'ın [Cüzdanlar](../using-zcash/wallets) sayfasında hangi cüzdanların NU7 uyumlu olduğu gösteriliyor.

</FaqItem>

<FaqItem q="Ücretlerin yeniden verilmesi ne zaman başlayacak?">

Mainnet'te 8.939.664 numaralı blokta; bloklar ortalama 25 saniyelik aralıklarla gelmeye devam ederse tahminen Şubat 2031 civarında.

</FaqItem>

<FaqItem q="NU7 neden yeni bir işlem biçimini atladı?">

Cüzdanları ve ayrıştırıcıları Ironwood'ın v6 biçiminden hemen sonra ikinci bir geçişe zorlamamak ve ücret paylaşımı blok başına hesaplandığı, dolayısıyla yeni bir işlem alanı gerekmediği için.

</FaqItem>

## Bilginizi sınayın

1. NU7 sonrasında günlük ZEC arzı neden aynı kalıyor?
2. Dolaşımdan çıkarılan ücretlerin %60'ına ne oluyor?
3. NU7 sonrasında Sprout fonları neden harcanamıyor?
4. Bu yükseltmede hiç yükseltilmemiş bir düğüm neden özellikle risklidir?

**Yanıtlar:** (1) Blok başına sübvansiyon üçte bire düşerken bloklar üç kat daha sık gelmeye başladı; (2) NSM Değer Bakiyesi'ne eklenir ve 8.939.664 numaralı bloktan itibaren madencilere yeniden verilir; (3) Sprout harcamaları yalnızca NU7'in geçersiz kıldığı v4 biçiminde bulunur; (4) ZIP 259 otomatik kapanma kuralından muafiyet sağladı, bu nedenle eski bir düğüm yanlış Zincir'de çalışmaya devam edebilir.

## Kaynaklar

- [ZIP 259: NU7 Ağ Yükseltmesi](https://zips.z.cash/zip-0259)'nin devreye alınması
- [ZIP 218: 25 saniyelik blok hedef aralığı](https://zips.z.cash/zip-0218)
- [ZIP 235: İşlem ücretlerinin %60'ını dolaşımdan çıkar](https://zips.z.cash/zip-0235)
- [ZIP 237: Ağ Sürdürülebilirlik Mekanizması: Yarılanma takvimini koruyan arz](https://zips.z.cash/zip-0237)
- [ZIP 2003: 4. sürüm işlemlere izin verme](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0 sürüm notları](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Topluluk Forumu: NU7 Zaman çizelgesi](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 hazırlık panosu](https://cryppit.github.io/nu7-readiness/): NU7 sonrasında hangi cüzdanların, kütüphanelerin, köprülerin ve takas hizmetlerinin gönderim yapabildiği; kamuya açık kanıtlara dayanır (Cryppit; ücretsiz, anahtarsız, salt okunur)

## İlgili Sayfalar

| Sayfa | İlgili olma nedeni |
|---|---|
| [Ironwood](./Ironwood.md) | serideki önceki yükseltme; v6 işlemlerini kullanıma sundu |
| [25 Saniyelik Bloklar Gerçekte Neleri Değiştiriyor](../research/what-25-second-blocks-actually-change) | daha hızlı blok süresine daha yakından bakış |
| [Ağ Sürdürülebilirlik Mekanizması](./Network_Sustainability_Mechanism.md) | ücretlerin dolaşımdan çıkarılması ve yeniden verilmesinin nasıl NU7 etkinleştiği; rakamlarla |
| [Sprout](./Sprout.md) | kullanımdan kaldırılan NU7 havuzu |
| [Fonları Kurtarma](../using-zcash/recovering-funds) | Sprout dondurmasının eski fonlar için ne anlama geldiği |
| [İşlemler](../using-zcash/transactions) | NU7 sonrasında sona erme süreleri ve onaylar |

---

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [Ironwood](../zcash-tech/ironwood)
