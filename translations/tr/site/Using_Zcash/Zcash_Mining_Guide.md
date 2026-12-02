<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC’inizi (veya hobi amaçlı GPU’nuzu) bir havuza yönlendirin, işi diğer madencilerle paylaşın ve tek başınıza blok bulmak için yıllarca beklemek yerine düzenli ZEC ödemeler alın.

> **Daha fazla bilgi**  
> Evde madenciliği (240 V güç ve ısının yeniden kullanımı dahil), hesapsız / KYC gerektirmeyen havuzları, korumalı ödemeleri, barındırmalı madenciliği ve hash gücü kiralamayı ele alan, gizliliğe odaklı tamamlayıcı bir saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Kısaca

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtı (proof of work) kullanır. Ağda ASIC’ler baskındır; bu nedenle GPU’lar çoğunlukla hobi amaçlı ve test için kullanılır.
* Küçük kurulumlarda tek başına madencilik nadiren blok bulur. Bir havuz, hash gücünü birleştirir ve bulduğu her bloktan size pay öder.
* Üç şeye ihtiyacınız var: ödemeler için bir Zcash cüzdan adresi, madencilik donanımı ve madencilik yazılımı (veya ASIC’in yerleşik gösterge paneli).
* Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri gecikmeden korumalı hâle getirin.
* Havuzlar ücret (genellikle %0–3), ödeme yöntemi (PPLNS, PPS+, TIDES vb.), minimum ödeme tutarı, korumalı ödeme desteği ve sunucu konumu bakımından farklılık gösterir.
* Önce kârlılığı kontrol edin: Madenciliğin kazanç sağlayıp sağlamayacağını elektrik fiyatı, donanım maliyeti ve ZEC fiyatı belirler.
* İleri düzey seçenek: Kendi Zebra düğümünüzü çalıştırın ve onun `getblocktemplate` RPC’sine karşı madencilik yapın.

## Temel Açıklama

Yeni Zcash bloklar madencilikle üretilir. Madenciler bir Equihash bulmacasını çözmek için yarışır; geçerli çözümü ilk bulan sonraki bloğu ekler ve blok ödülünü kazanır. Katkıda bulunduğunuz hash gücü ne kadar fazlaysa kazanma sıklığınız o kadar artar; ancak günümüzün ağı karşısında tek bir ev düzeneğinin kendi başına kazanma olasılığı neredeyse yoktur.

Madencilik havuzu bu sorunu çözer. Havuz, her madenciye pay adı verilen daha küçük iş parçaları verir. Kabul edilen her pay, hash gücüne katkıda bulunduğunuzu kanıtlar. Havuzdaki herhangi biri bir blok bulduğunda ödül paylara göre bölüştürülür ve bakiyeniz havuzun minimum tutarını aşınca ödemeniz otomatik olarak yapılır.

Kurulumun aşağıdaki adımlarda ele alınan beş bölümü vardır:

1. Ödemeleri alacağınız bir cüzdan adresi.
2. Donanım: Öncelikle bir Equihash ASIC (GPU’lar yalnızca hobi/test amaçlıdır).
3. Bir havuz (hesap gerektiren ve gerektirmeyen seçenekler vardır).
4. Havuzun stratum sunucusuna yönlendirilmiş, kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` kullanan madencilik yazılımı.
5. İzleme: Kabul edilen paylar, hash gücü, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilikte Equihash iş kanıtı algoritmasını kullanan, gizliliğe odaklı bir kripto paradır. Zcash madenciliği; ZEC ödülleri karşılığında karmaşık matematik problemlerini çözmek, işlemleri doğrulamak ve ağı güvence altına almak için hesaplama gücü kullanmayı içerir. Ağın zorluk seviyesi yüksek olduğundan, çoğu kullanıcı için tek başına madencilik önerilmez. Başkalarıyla hash gücünüzü birleştirerek düzenli ödüller kazanmanın en iyi yolu bir madencilik havuzuna katılmaktır.

Bu rehber, kişisel donanımla Zcash madenciliğine odaklanır. ASIC’ler GPU’lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatı sonucu değiştirdiğinden, kârlılığı [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, ZIP 218’i etkinleştirdi. Bu yükseltme, hedef blok süresini 75 saniyeden 25 saniyeye düşürür (günde 3.456 blok) ve blok sübvansiyonunu 0.52083333 ZEC olarak belirler. Her sübvansiyonun %80’i madenciye (~0.4167 ZEC), %12’si coinholder’ların kontrolündeki fona ve %8’i Zcash Community Grants gider. Bloklar üç kat daha sık geldiği için günlük ihracın miktarı NU7 öncesiyle yaklaşık aynı kalır. Yarılanma aralığı 5.040.000 bloktur. Tam takvim için [Zcash Para Politikasına](/zcash-tech/zcash-monetary-policy) bakın.

Madenci açısından bu, blokların ve havuz paylarının daha sık, ancak her seferinde daha küçük bir ödülle gelmesi demektir. Günlük ödülden beklenen payınız yine de tüm ağla karşılaştırıldığında sahip olduğunuz hash gücüne bağlıdır.

## Gereksinimler

### Donanım

**ASIC Madenciliği (önerilen):**

- Equihash uyumlu ASIC’ler; örneğin Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) veya önceki Z15 serisi birimler.
- Güncel tam boyutlu Equihash ASIC’ler genellikle özel bir 200–240 V devre gerektirir (kurutucu prizine benzer). Sürekli yük ve uygun elektrik tesisatı için plan yapın.
- Bu makineler gürültülüdür (~75 dB) ve ciddi miktarda ısı üretir. Garaj, atölye veya açık alan gibi özel mekânlar için uygundur. Serin aylarda ısı, ortamı ısıtmak için yeniden kullanılabilir.
- Güvenilir kaynaklardan satın alın. Geliştirme aşamasında olan daha küçük ve daha düşük güçlü ev tipi üniteler bulunuyor; satın almadan önce teknik özellikleri doğrulayın.

**GPU Madenciliği (yalnızca hobi / test amaçlı):**

- En az 4 GB VRAM belleğe sahip NVIDIA veya AMD GPU’ları (ör. RTX 3060 veya benzeri).
- ASIC’lerden çok daha verimsizdir. Çok GPU’lu düzenekler makul hash gücüne ulaşabilir, ancak kârlılık açısından rekabetçi değildir.
- Uygun bir anakart, yeterli güce sahip bir PSU ve iyi soğutma gerekir.

**Genel:** Kurulum/izleme için kararlı internet bağlantısı ve bir bilgisayar. Ağda ASIC’ler baskındır.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (kararlılık için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC’ler için: Üreticinin yerleşik aygıt yazılımını/gösterge panelini kullanın (ör. Bitmain web arayüzü).
  - GPU’lar için: lolMiner (AMD/NVIDIA desteği vardır), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödeme almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (mobil/masaüstü), Zkool (mobil/masaüstü).
  - Havuz destekliyorsa, korumalı ödemeler için birleşik adresi (`u1…`) tercih edin.
  - Şeffaf (`t1…`) adresler daha basittir ancak gizlilikleri daha düşüktür — fonları gecikmeden korumalı hâle getirin.
  - [wallets](/using-zcash/wallets) adresinden indirin. Kurtarma ifadenizi güvenli biçimde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatlice hesaplayın. Bir Z15 Pro sürekli olarak ~2,8 kW güç çeker.
- **Antivirüs:** Kurulum sırasında devre dışı bırakın; madencileri tehdit olarak işaretleyebilir.
- **Gizlilik notları:** Yeni çıkarılmış coin’lerin zincir üstünde satın alma geçmişi yoktur. Zincir dışı sinyaller (donanım satın alma kayıtları, elektrik faturaları, havuzla paylaşılan IP adresi) yine de mevcut olabilir. Uygun olduğunda hesapsız havuzları ve korumalı ödemeleri tercih edin.

## Bir Madencilik Havuzuna Katılma Adımları

### Adım 1: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesinden[wallets](/using-zcash/wallets) bir cüzdan indirip kurun.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli biçimde yedekleyin.
3. Bir alım adresi oluşturun. Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresi tercih edin. Adresi not edin.
4. Şeffaf bir adres (`t1…`) kullanıyorsanız bunu yalnızca madencilik için kullanın ve fonları gecikmeden korumalı hâle getirin.

### Adım 2: Donanımınızı Hazırlayın

**ASIC’ler için:**

1. ASIC’i uygun bir 200–240 V güç devresine ve Ethernet’e bağlayın.
2. Bir ağ tarayıcısı veya üreticinin aracıyla IP adresini bulun.
3. Web gösterge paneline erişin (varsayılan kimlik bilgileri genellikle root/root olur — bunları değiştirin).

**GPU’lar için (yalnızca hobi amaçlı):**

1. GPU’ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyiminiz varsa hız aşırtma yapın (kararlılık için MSI Afterburner kullanın; verimlilik için çekirdek saat hızında +100-200, bellekte -500 hedefleyin).

> **Uyarı:** Uygun havalandırma sağlayın. Madencilik ciddi miktarda ısı üretir. Test etmek için düşük ölçekte başlayın.

### Adım 3: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları işi dağıtır ve ödülleri katkıda bulunduğunuz hash gücüne göre paylaşır. Ücretleri (genellikle %0–3), ödeme yöntemini, minimum ödeme tutarını, korumalı/birleşik adres desteğini, sunucu konumunu (düşük gecikme), güvenilirliği ve hesap ya da KYC gerekip gerekmediğini dikkate alarak seçim yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, minimum ödeme tutarları ve kurallar değişebilir — her havuzun sitesinden doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (solo seçeneği de var), kayıt gerekmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı, çoklu coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, küresel sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC’ler için uygun.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından işletilen profesyonel Zcash madencilik havuzu. PPLNS ödemelerini kullanır, şeffaf ödül takibi ve kurumsal düzeyde destek sunar. Kurumsal ve büyük ölçekli ASIC madencileri için en uygunudur; hesap doğrulaması gerekir.
- **Luxor**: FPPS seçenekleri bulunan köklü havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerine kurulu bir Zcash havuz; şu anda herkese açık bir test ağı olarak çalışıyor. Henüz gerçek ZEC ödemeleri yapılmadığından burayı kazanç kaynağı olarak değil, kurulumunuzu test etme yolu olarak değerlendirin. Ayrıntılar için aşağıdaki özel bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve daha küçük hesapsız seçenekler.

Önce hesapsız / KYC gerektirmeyen havuzları listeleyen, korumalı coinbase veya `u1` ödemeleri olan seçenekler de içeren, gizliliğe odaklı bir dizin için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Merkeziyetsizliği desteklemek için uygun olduğunda daha küçük havuzları tercih edin. Güncel stratum uç noktalarını, ücretleri ve ödeme kurallarını her zaman havuzun kendi sitesinden doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesapsız havuzlarda stratum adresini not edin).
2. Gerekliyse hesap oluşturun ya da cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgeniz için havuzun stratum sunucusunu ve portunu not edin.

### Adım 4: Madencilik Yazılımını Kurun ve Yapılandırın

**ASIC’ler için (örnek: Bitmain Antminer):**

1. Web gösterge panelinde oturum açın.
2. Miner Configuration bölümüne gidin.
3. Havuz bilgilerini ekleyin:
   - URL: `stratum+tcp://zec.2miners.com:1010` (veya havuzun önerdiği uç nokta)
   - Kullanıcı adı: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Parola: `x` (veya havuzun belirttiği değer)
4. Kaydedin ve madenciyi yeniden başlatın.

**GPU’lar için (örnek: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS` yerine ZEC adresinizi yazın ve bir çalışan adı belirleyin. Varsa bölgesel sunucuları kullanın (ör. `eu.zec.2miners.com:1010`).

**Diğer yazılımlar için (ör. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** 10–15 dakika çalıştırın; kabul edilen payları ve hash gücünü konsoldan kontrol edin.

### Adım 5: Madenciliği Başlatın ve İzleyin

1. Madenciyi başlatın: Havuzla bağlantı kurup pay göndermeye başlayacaktır.
2. Şunlar üzerinden izleyin:
   - Havuz gösterge paneli (hesapsız havuzlarda cüzdan adresinizle arayın): hash gücü, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: hatalar, sıcaklık (üretici sınırları içinde tutun).
   - Araçlar: Uzaktan düzenek yönetimi için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Minimum tutara ulaştığınızda (ör. 0,05 ZEC) çoğu havuz ödemeyi otomatik yapar. Havuz kurallarını kontrol edin.

### Foundry Zcash Havuzunu İzleme

Foundry Zcash Havuzu kullanıcıları için:

- Madenci performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin çalışanlar
  - Bildirilen hash gücü
  - Kabul edilen paylar
  - Tahmini ödüller
  - Ödeme durumu

Foundry bir PPLNS ödül modeli kullandığından, madencilik ödülleri yalnızca anlık hash gücüne değil, havuzun ödül penceresi boyunca katkıda bulunulan paylara bağlıdır.

Önerilen izleme uygulamaları:

- ASIC gösterge panelindeki hash gücünü Foundry tarafından bildirilen değerle karşılaştırın.
- Reddedilen payları, eski payları veya bağlantı kararsızlığını inceleyin.
- Kesinti, gönderilen payları ve olası ödülleri düşürdüğünden ağ bağlantısını kararlı tutun.

## Hash Gücü Elde Etmenin Diğer Yolları

- **Barındırmalı madencilik:** Makine size aittir; bir tesis güç, soğutma ve çoğu zaman onarım işlerini üstlenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırmalı madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hash gücü kiralama:** Bir pazaryerinden Equihash hash gücü kiralayıp bir havuza yönlendirin. Barındıracak donanımınız olmaz, ancak maliyetler kazançları aşabilir ve fiyatlar değişkenlik gösterir. [minezec.org hash gücü kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Test Ağı Havuzu ve Aktarım Ağı

Sovright (sovright.com), Stratum V2 madencilik havuzunu ve ayrı bir blok aktarım ağını işletir. Bu ikisi farklı işler yapar ve aşağıda ayrı ayrı ele alınır.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu ana ağda değil, herkese açık bir Zcash test ağında çalışır (NU6, Stratum V2). Test ağı gerçek ZEC ödemesi yapmaz. Kazanç elde etmek için değil, madenci yapılandırmanızı test etmek için kullanın.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencisini havuza yönlendirin; paylarınız canlı gösterge panelinde görünür.
- Sovright ayrıca, havuzun işlerini olduğu gibi almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 vekil sunucusu yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencinizi doğrudan havuza değil, vekil sunucuya yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  ve `yourname.rig1` gibi bir çalışan adı kullanın.

- Sovright şeffaflık sayfasında, bazı havuzların filtrelediği korumalı işlemler için “hepsini dahil et” ilkesi belirtir. Her bloğa imzalı bir tasdik eklenir; böylece ilke bağımsız olarak denetlenebilir.
- Örnek gösterge paneli verileri yerine kendi çalışanlarınızı izlemek için mining.sovright.com adresinde hesap oluşturun (Google veya e-posta ile oturum açın).

### Aktarım Ağı (relay.sovright.com)

Sovright ayrıca Zcash ana ağında herkese açık bir blok aktarım ağı işletir. Bir havuz bir blok bulduğunda, bloğun ağın geri kalanına ne kadar hızlı ulaştığı, bloğun ne sıklıkla yetim kalacağını belirler. Yetim kalması, yayılma yarışını kaybetmesi ve ödülün yitirilmesi anlamına gelir. Aktarım ağı, hata düzeltmeli kompakt blok aktarımı kullanarak blokları dört bölgeye iletir.

Herkese açık gösterge paneli bu etkiyi canlı gösterir: aktarıma bağlı bölgelerde yeni bloklar, sıradan eşler arası dedikodunun sürdüğü sürenin yarısından çok daha kısa sürede görülür; gösterge paneli ayrıca ağın anlık yetim kalma oranını izler.

Bu altyapı bireysel madenciler için değil, havuz işletmecileri içindir. Sovright açık kaynaklı mining-infra deposu, bulunan blokları yerel P2P’den daha hızlı biçimde ağa iletmek için kullanılan bir submitblock aktarım ağ geçidini belgeler. Bağlanmak için aktarım ağı eş adreslerini ve bir kimlik doğrulama anahtarını edinmek üzere doğrudan Sovright ile (support@sovright.com) iletişime geçin.

## Kendi Zebra düğümünüze karşı madencilik

Yukarıdaki her şey madencinizi başkasının havuzuna yönlendiriyor. Diğer yol, kendi düğümünüzü çalıştırıp madencilik yazılımınızın ondan iş istemesini sağlamaktır. zcashd 18 Temmuz 2026'da durdurulduğundan beri bunun için [Zebra](/zcash-tech/zebra-full-node), yani bu bölümde ele alınan düğüm gerekir.

Zebra'ın rolü küçük ve belirgindir: blok şablonları oluşturur ve çözülmüş blokları RPC arayüzü üzerinden kabul eder. Hash hesaplamasını madencilik yazılımı yapar; birkaç madenci arasında ödülleri paylaştırma işi ise havuz yazılımına aittir. Tek başınıza madencilik yaparken bir blok bulup bulamayacağınız, ağın hash oranındaki payınıza bağlıdır; bu bölüm bunu tahmin etmeye çalışmaz. Bu nedenle bu sayfanın girişinde çoğu kullanıcıya tek başına madencilik önerilmez.

Adımlar, 8 Ekim 2026 itibarıyla geçerli olan iki Zebra Book sayfasını izler: [Zcash ile Zebra](https://zebra.zfnd.org/user/mining.html) ve [Zebra ile Docker](https://zebra.zfnd.org/user/mining-docker.html). Anahtar adları ve varsayılanlar sürümler arasında değişir; bu yüzden bunlara güvenmeden önce Book'u kontrol edin.

### Ödülün gönderileceği adresi ayarlayın

Varsayılan ayarlarla bir yapılandırma dosyası oluşturun, ardından dosyayı düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Bir madenci adresi gereklidir ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra şeffaf bir P2PKH veya P2SH adresini, bir Sapling adresini ya da Birleşik Adresi kabul eder. Birden fazla alıcısı olan Birleşik Adresler için Book, Zebra'ın tek bir alıcıya ödeme yaptığını ve “önce Orchard, sonra Sapling, ardından şeffaf alıcıyı tercih ettiğini” belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenebilir:

| Anahtar | Ne işe yarar | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madenciliğini yaptığınız her bloğun coinbase girdisine, Zebra'ın kendi işaretinden sonra, havuz adı gibi herkese açık bir etiket ekler ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bu sınır aşılırsa “Zebra başlatmayı reddeder” |
| `miner_memo` | Ödül çıktısına korumalı bir memo ekler. `extra_coinbase_data`'dan farklı olarak bu herkese açık değildir: yalnızca alıcı adresin görüntüleme anahtarına sahip biri okuyabilir ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gönderildiğinde çalışır. Şeffaf bir adresle “sessizce etkisiz kalır” |

### RPC portunu açın

Madencilik yazılımı Zebra ile JSON-RPC üzerinden iletişim kurar. Dinleneceği bir adres belirtmediğiniz sürece bu bağlantı kapalı kalır ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232, Mainnet'teki standart RPC portudur. `127.0.0.1` portu yalnızca aynı makineden erişilebilir durumda tutar.

Zebra 2.0.0 sürümünden bu yana RPC portu, zcashd'ın kullandığına benzer bir yöntem olan çerezle korunur. RPC uç noktası başlatıldığında Zebra çerez dosyasını yazar, kapatıldığında ise siler. Varsayılan olarak dosya Zebra önbellek dizininde bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` konumundadır ve tek satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyanın konumunu değiştirir. `rpc.enable_cookie_auth = false` ise denetimi kapatır ve böylece RPC portunun tek kimlik doğrulama yöntemini devre dışı bırakır: porta erişebilen herkes artık çağrı yapabilir.

### Zebra'ı başlatın ve eşitlenmesini bekleyin

```bash
zebrad
```

Zebra yapılandırmayı varsayılan konumdan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` parametresini geçin. Eşitleme tamamlanana kadar bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node), donanım ve disk alanı gereksinimlerini ele alır.

### getblocktemplate ile kontrol edin

`getblocktemplate`, madencilik yazılımının iş almak için yaptığı çağrıdır; bu nedenle aynı zamanda en hızlı testtir ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Çerez dosyanızın içeriğini `__cookie__:PASSWORD` yerine koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür. Bu alanlar arasında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunur. `extra_coinbase_data` ayarını yaptıysanız Book, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı bu düğüme yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232` değerini ve çerezdeki kullanıcı adıyla parolayı verin. Book, Zebra'ın “çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini” söyler ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Book'tan iki not:

- **s-nomp yalnızca test içindir.** Book, s-nomp kurulumunu “deneysel” olarak nitelendirir ve s-nomp'un “NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı kaldığını” belirtir. [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ise s-nomp'un “NU5 veya sonraki ağ yükseltmeleri için resmî olarak güncellenmediğini” ekler ve üretim ortamında madencilik yapanlara mevcut yükseltmeleri destekleyen havuz yazılımlarını önerir.
- **Zebra kullanıma hazır bir yığın sunar.** Zebra deposunda, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) içinde bir Docker Compose kurulumu bulunur. Bu kurulum, bir madencilik havuzuyla birlikte Zebra'ı başlatır; isterseniz bir CPU madencisi de başlatabilir. İçindeki havuz s-nomp'tur ve değiştirmediğiniz sürece Testnet'te başlar; bu nedenle bunu bileşenlerin nasıl çalıştığını öğrenmek için kullanın.

### Docker yolu

Book'un en kısa yolu, `zfnd/zebra` Docker imajıdır. Adres ve RPC portu ortam değişkenleriyle iletilir ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Aşağıdaki komut, Book'taki komutun bir değişiklik yapılmış hâlidir: RPC portunu yalnızca ana makinenin loopback adresinde yayımlar; böylece diğer makineler porta erişemez.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Bu komut Mainnet düğümünü başlatır, P2P portunu (8233) Docker ana makinesinde yayımlar ve RPC portunu (8232) yalnızca ana makinenin kendisinden erişilebilir kılar. Çerez içeriğini şu komutla yazdırın:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0` değerini `ZEBRA_RPC__LISTEN_ADDR` olarak bırakın.** Bu, Zebra'ın kapsayıcı içinde dinlediği adrestir. Docker yayımlanan bir portu kapsayıcının kendi ağ arayüzüne yönlendirir. Bu nedenle kapsayıcı içinde `127.0.0.1` adresinde dinleyen bir Zebra, ana makineden gelen bağlantıyı bile alamaz. Portu ağdan yalıtan, `-p` önündeki `127.0.0.1:` değeridir.
- **Book'taki komut**, RPC portunu `-p 8232:8232` ile yayımlar. Bu, portu ana makinenin tüm ağ arayüzlerinde açar.
- **Testnet'te deneme yapmak için** `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` değerini ayarlayın, `-p 18233:18233` ve `-p 127.0.0.1:18232:18232` portlarını yayımlayın ve bir Testnet adresi kullanın. Mainnet adresi Zebra'ın Testnet'te başlamasını engeller; tersi de geçerlidir.

Madencilere ödeme yapmak ve cüzdanı yönetmek bu bölümün kapsamı dışındadır. Cüzdanla ilgili bilgi için [Zallet](/zcash-tech/zallet) sayfasına bakın.

## İpuçları ve en iyi uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org hesaplayıcısı](https://minezec.org/calculator/)). Rakamlar ZEC fiyatına, ağın hash oranına ve elektrik tarifelerine göre değişir. Tahminler için güncel referans makine Z15 Pro modelidir.
- **Gizlilik:** Birleşik (`u1…`) adresleri ve hesap gerektirmeyen havuzları tercih edin. Şeffaf ödemeleri gecikmeden korumalı adreslere aktarın. Adresleri tekrar kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda ve cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarları asla paylaşmayın. ASIC varsayılan kimlik bilgilerini değiştirin.
- **Sorun giderme:** Pay alamıyorsanız güvenlik duvarını, antivirüsü veya yanlış yapılandırmayı kontrol edin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ya da Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge panelindeki hash oranını havuzun bildirdiği hash oranıyla karşılaştırın. Reddedilen veya eski payları araştırın. Bağlantının kararlı kalmasını sağlayın.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynaklar kullanın. Soğuk iklimlerde ısıyı yeniden kullanmak maliyetin bir kısmını karşılayabilir.
- **Güncellemeler:** Zcash gelişmeye devam ediyor. Ağ değişiklikleri için resmî kaynakları kontrol edin.

## İlgili sayfalar

- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmalar
- [Zcash Para Politikası](/zcash-tech/zcash-monetary-policy) — blok ödülleri ve arz
- [Cüzdanlar](/using-zcash/wallets) — ödemeler için cüzdan seçin
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizlilik odaklı madencilik saha kılavuzu (evde, barındırılan, kiralık ve hesap gerektirmeyen havuzlar)
