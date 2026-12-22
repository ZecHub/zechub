<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC’inizi (veya hobi amaçlı GPU’nuzu) bir havuza yönlendirin, işi diğer madencilerle paylaşın ve tek başınıza bir blok bulmak için yıllarca beklemek yerine düzenli ZEC ödemeler alın.

> **Daha fazla bilgi**  
> Evde madenciliği (240 V güç ve ısıyı yeniden kullanma dâhil), hesapsız / KYC gerektirmeyen havuzları, korumalı ödemeleri, barındırılan madenciliği ve hashrate kiralamayı ele alan, gizliliğe odaklı tamamlayıcı saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Özet

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtı kullanır. Ağda ASIC’ler baskındır; bu nedenle GPU’lar çoğunlukla hobi ve test amaçlı kullanılır.
* Tek başına madencilik yapan küçük sistemlerin blok bulması pek olası değildir. Bir havuz, hashrate’i bir araya getirir ve bulduğu her bloktan size pay öder.
* Üç şeye ihtiyacınız var: Ödemeler için bir Zcash cüzdan adresi, madencilik donanımı ve madencilik yazılımı (veya ASIC’in yerleşik gösterge paneli).
* Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri alır almaz korumalı hâle getirin.
* Havuzlar ücretlerine (genellikle %0–3), ödeme yöntemlerine (PPLNS, PPS+, TIDES vb.), minimum ödeme miktarına, korumalı ödemeleri destekleyip desteklemediklerine ve sunucu konumlarına göre değişir.
* Önce kârlılığı kontrol edin: Elektrik fiyatı, donanım maliyeti ve ZEC fiyatı, madenciliğin kârlı olup olmadığını belirler.
* İleri seviye seçenek: Kendi Zebra düğümünüzü çalıştırın ve `getblocktemplate` RPC’si üzerinden madencilik yapın.

## Temel Açıklama

Madencilik, yeni Zcash blokların oluşturulma yöntemidir. Madenciler bir Equihash bulmacasını çözmek için yarışır; geçerli çözümü ilk bulan, sıradaki bloğu ekler ve blok ödülünü kazanır. Katkıda bulunduğunuz hashrate ne kadar yüksek olursa kazanma sıklığınız o kadar artar; ancak bugünkü ağda tek bir ev tipi sistemin kendi başına kazanması neredeyse hiç mümkün değildir.

Madencilik havuzu bu sorunu çözer. Havuz, her madenciye “share” adı verilen daha küçük iş parçaları verir. Kabul edilen her share, hashrate katkısında bulunduğunuzu kanıtlar. Havuzdaki herhangi biri bir blok bulduğunda ödül, share’lere göre paylaştırılır ve bakiyeniz havuzun minimum miktarını aştığında ödemeniz otomatik olarak yapılır.

Kurulum, aşağıda adım adım açıklanan beş bölümden oluşur:

1. Ödemeleri almak için bir cüzdan adresi.
2. Donanım: Öncelikle bir Equihash ASIC (GPU’lar yalnızca hobi/test amaçlıdır).
3. Bir havuz (hesap gerektiren veya gerektirmeyen seçenekler vardır).
4. Havuzun stratum sunucusuna yönlendirilmiş madencilik yazılımı; kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` kullanılır.
5. İzleme: Kabul edilen share’ler, hashrate, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilik için Equihash iş kanıtı algoritmasını kullanan, gizliliğe odaklı bir kripto para birimidir. Zcash madenciliği, hesaplama gücüyle karmaşık matematik problemlerini çözmeyi, işlemleri doğrulamayı ve ZEC ödülleri karşılığında ağı güvence altına almayı içerir. Ağın zorluk seviyesi yüksek olduğundan, çoğu kullanıcı için tek başına madencilik önerilmez. Tutarlı ödüller kazanmanın en iyi yolu, hash gücünüzü başkalarınınkiyle birleştirerek bir madencilik havuzuna katılmaktır.

Bu rehber, kişisel donanımla Zcash madenciliğine odaklanır. ASIC’ler GPU’lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatı sonucu değiştirdiğinden, kârlılığı [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, ZIP 218’i etkinleştirdi. Bu yükseltme, hedef blok süresini 75 saniyeden 25 saniyeye indirir (günde 3.456 blok) ve blok sübvansiyonunu 0,52083333 ZEC olarak belirler. Her sübvansiyonun %80’i madenciye (~0,4167 ZEC), %12’si coin sahiplerinin kontrolündeki bir fona, %8’i ise Zcash Community Grants gider. Bloklar üç kat daha sık geldiğinden günlük arz, NU7 öncesiyle yaklaşık aynı kalır. Yarılanma aralığı 5.040.000 bloktur. Tam takvim için [Zcash Para Politikasına](/zcash-tech/zcash-monetary-policy) bakın.

Madenciler için bunun anlamı, blokların ve havuz share’lerinin daha sık, ancak daha düşük ödüllerle gelmesidir. Günlük ödülden beklenen payınız yine tüm ağla karşılaştırıldığında hashrate’inize bağlıdır.

## Gereksinimler

### Donanım

**ASIC Madenciliği (önerilen):**

- Equihash uyumlu ASIC’ler; örneğin Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) veya önceki Z15 serisi cihazlar.
- Güncel, tam boyutlu Equihash ASIC’ler genellikle özel bir 200–240 V devre gerektirir (kurutucu prizi gibi). Sürekli yükü ve uygun elektrik tesisatını planlayın.
- Bu makineler gürültülüdür (~75 dB) ve önemli miktarda ısı üretir. Garaj, atölye veya açık alan gibi özel yerlerde kullanıma uygundur. Soğuk aylarda ısı, ortam ısıtması için yeniden kullanılabilir.
- Güvenilir kaynaklardan satın alın. Geliştirme aşamasında daha küçük ve düşük güçlü ev tipi cihazlar da vardır; satın almadan önce teknik özellikleri doğrulayın.

**GPU Madenciliği (yalnızca hobi / test amaçlı):**

- En az 4 GB VRAM belleğe sahip NVIDIA veya AMD GPU’lar (ör. RTX 3060 veya benzeri).
- ASIC’lerden çok daha verimsizdir. Çok GPU’lu sistemler makul hashrate’lere ulaşabilir, ancak kârlılık açısından rekabetçi değildir.
- Uygun bir anakart, yeterli güç kaynağı ve iyi soğutma gerekir.

**Genel:** Kurulum/izleme için kararlı internet bağlantısı ve bir bilgisayar gerekir. Ağda ASIC’ler baskındır.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (kararlılık için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC’ler için: Üreticinin yerleşik firmware’ini/gösterge panelini kullanın (ör. Bitmain’ın web arayüzü).
  - GPU’lar için: lolMiner (AMD/NVIDIA desteği vardır), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödemeleri almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (mobil/masaüstü), Zkool (mobil/masaüstü).
  - Havuz destekliyorsa, korumalı ödemeler için birleşik adresi (`u1…`) tercih edin.
  - Şeffaf (`t1…`) adresler daha kolaydır, ancak gizlilikleri daha düşüktür — aldığınız fonları hemen korumalı hâle getirin.
  - [wallets](/using-zcash/wallets) adresinden indirin. Kurtarma ifadenizi güvenli bir şekilde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatlice hesaplayın. Bir Z15 Pro sürekli olarak ~2,8 kW güç çeker.
- **Antivirüs:** Kurulum sırasında devre dışı bırakın; madencileri tehdit olarak işaretleyebilir.
- **Gizlilik notları:** Yeni çıkarılan coin’lerin zincir üstünde satın alma geçmişi yoktur. Zincir dışı izler (donanım satın alma kayıtları, elektrik faturaları, havuza bağlanan IP adresi) yine de bulunabilir. Uygun olduğunda hesapsız havuzları ve korumalı ödemeleri tercih edin.

## Madencilik Havuzuna Katılmak İçin Adım Adım Rehber

### 1. Adım: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesi olan [wallets](/using-zcash/wallets) adresinden bir cüzdan indirip yükleyin.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli bir şekilde yedekleyin.
3. Bir alım adresi oluşturun. Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresi tercih edin. Adresi bir yere not edin.
4. Şeffaf (`t1…`) adres kullanıyorsanız, bunu yalnızca madencilik için kullanın ve fonları hemen korumalı hâle getirin.

### 2. Adım: Donanımınızı Hazırlayın

**ASIC’ler için:**

1. ASIC’i uygun bir 200–240 V güç devresine ve Ethernet’e bağlayın.
2. Bir ağ tarayıcısı veya üreticinin aracıyla IP adresini bulun.
3. Web gösterge paneline erişin (varsayılan kimlik bilgileri genellikle root/root olur — bunları değiştirin).

**GPU’lar için (yalnızca hobi amaçlı):**

1. GPU’ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyimliyseniz hız aşırtma yapın (kararlılık için MSI Afterburner kullanın; verimlilik amacıyla çekirdek saat hızını +100-200, bellek saat hızını -500 olarak ayarlayın).

> **Uyarı:** Yeterli havalandırma olduğundan emin olun. Madencilik önemli miktarda ısı üretir. Test etmek için küçük başlayın.

### 3. Adım: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları işi dağıtır ve ödülleri katkıda bulunduğunuz hashrate’e göre paylaşır. Ücretlere (genellikle %0–3), ödeme yöntemine, minimum ödeme miktarına, korumalı/birleşik adres desteğine, sunucu konumuna (düşük gecikme), güvenilirliğe ve hesap ya da KYC gerekip gerekmediğine göre seçim yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, minimum ödeme miktarları ve kurallar değişebilir — her havuzun kendi sitesinden doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (tek başına madencilik seçeneği vardır), kayıt gerekmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı ödeme, birden fazla coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, küresel sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC’lere uygun.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından işletilen profesyonel bir Zcash madencilik havuzu. PPLNS ödemeleri kullanır, şeffaf ödül takibi ve kurumsal düzeyde destek sunar. Kurumsal ve büyük ölçekli ASIC madencileri için en uygunudur; hesap doğrulaması gerekir.
- **Luxor**: FPPS seçenekleri sunan köklü bir havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerine kurulu, herkese açık bir testnet üzerinde çalışan Zcash havuzu. Henüz gerçek ZEC ödemeleri yapılmadığından, kazanç kaynağı olarak değil, kurulumunuzu test etmek için kullanın. Ayrıntılar için aşağıdaki özel bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve hesap gerektirmeyen daha küçük seçenekler.

Önce hesapsız / KYC gerektirmeyen havuzları listeleyen, korumalı coinbase veya `u1` ödemeleri sunan seçenekleri de içeren gizlilik odaklı bir rehber için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Merkeziyetsizliği desteklemek için mümkün olduğunda daha küçük havuzları tercih edin. Güncel stratum uç noktalarını, ücretleri ve ödeme kurallarını daima havuzun kendi sitesinden doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesapsız havuzlar için stratum adresini not edin).
2. Gerekliyse bir hesap oluşturun; değilse doğrudan cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgeniz için havuzun stratum sunucusunu ve portunu not edin.

### 4. Adım: Madencilik Yazılımını Yükleyin ve Yapılandırın

**ASIC’ler için (örnek: Bitmain Antminer):**

1. Web gösterge panelinde oturum açın.
2. Miner Configuration bölümüne gidin.
3. Havuz bilgilerini ekleyin:
   - URL: `stratum+tcp://zec.2miners.com:1010` (veya havuzun önerdiği uç nokta)
   - Kullanıcı adı: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Parola: `x` (veya havuzun belirttiği değer)
4. Madenciyi kaydedip yeniden başlatın.

**GPU’lar için (örnek: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS` yerine ZEC adresinizi yazın ve bir worker adı belirleyin. Mevcut olduğunda bölgesel sunucuları kullanın (ör. `eu.zec.2miners.com:1010`).

**Diğer yazılımlar için (ör. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** 10–15 dakika çalıştırın; kabul edilen share’ler ve hashrate için konsolu kontrol edin.

### 5. Adım: Madenciliği Başlatın ve İzleyin

1. Madenciyi başlatın: Havuzla bağlantı kurar ve share göndermeye başlar.
2. Şunlar üzerinden izleyin:
   - Havuz gösterge paneli (hesapsız havuzlarda cüzdan adresinizle arayın): hashrate, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: hatalar, sıcaklık (üretici sınırları içinde tutun).
   - Araçlar: Uzaktan sistem yönetimi için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Çoğu havuz, minimum miktara (ör. 0,05 ZEC) ulaştığınızda otomatik ödeme yapar. Havuz kurallarını kontrol edin.

### Foundry Zcash Havuzunu İzleme

Foundry Zcash Pool kullanıcıları için:

- Madenci performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin worker’lar
  - Bildirilen hashrate
  - Kabul edilen share’ler
  - Tahmini ödüller
  - Ödeme durumu

Foundry, PPLNS ödül modeli kullandığından, madencilik ödülleri yalnızca anlık hashrate’e değil, havuzun ödül penceresinde katkıda bulunulan share’lere bağlıdır.

Önerilen izleme uygulamaları:

- ASIC gösterge panelindeki hashrate’i, Foundry tarafından bildirilen hashrate ile karşılaştırın.
- Reddedilen veya süresi geçmiş share’leri ya da bağlantı kararsızlığını araştırın.
- Kesintiler gönderilen share’leri ve olası ödülleri azalttığından, ağ bağlantısını kararlı tutun.

## Hashrate Elde Etmenin Diğer Yolları

- **Barındırılan madencilik:** Makine size aittir; tesis güç, soğutma ve çoğu zaman onarım işlerini üstlenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırılan madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hashrate kiralama:** Bir pazaryerinden Equihash hashrate kiralayın ve bunu bir havuza yönlendirin. Barındıracağınız donanım olmaz, ancak maliyetler kazancı aşabilir ve fiyatlar değişebilir. [minezec.org hashrate kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Testnet Havuzu ve Aktarım Ağı

Sovright (sovright.com), bir Stratum V2 madencilik havuzu ve ayrı bir blok aktarım ağı işletir. Farklı işler yaptıklarından, aşağıda ayrı ayrı ele alınırlar.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu ana ağda değil, herkese açık bir Zcash testnet’inde çalışır (NU6, Stratum V2). Testnet gerçek ZEC ödemesi yapmaz. Madenci yapılandırmanızı test etmek için kullanın; kazanç elde etmek için kullanmayın.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencisini havuza yönlendirin; share’leriniz canlı gösterge panelinde görünür.
- Sovright ayrıca havuzun işlerini olduğu gibi almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 proxy’si yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencinizi doğrudan havuz yerine proxy’ye yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1` gibi bir worker adı kullanın.

- Sovright şeffaflık sayfasında, bazı havuzların filtrelediği korumalı işlemler için “tümünü dâhil et” politikası belirtir. Politikanın bağımsız olarak kontrol edilebilmesi için her blok imzalı bir tasdik alır.
- Örnek gösterge paneli verileri yerine kendi worker’larınızı izlemek için mining.sovright.com’da hesap oluşturun (Google veya e-posta ile oturum açın).

### Aktarım Ağı (relay.sovright.com)

Sovright, ana ağ Zcash üzerinde ayrıca herkese açık bir blok aktarım ağı işletir. Bir havuz blok bulduğunda, bu bloğun ağın geri kalanına ne kadar hızlı ulaştığı yetim kalma sıklığını belirler. Yetim kalan bir blok, yayılma yarışını kaybeder ve ödülü alınamaz. Aktarım ağı, ileri hata düzeltmeli kompakt blok aktarımını kullanarak blokları dört bölgeye iletir.

Herkese açık gösterge paneli bu etkiyi canlı olarak gösterir: Aktarım ağına bağlı bölgelerde yeni bloklar, sıradan eşler arası dedikodu aktarımına kıyasla sürenin yarısından çok daha kısa bir sürede görülür; ayrıca gösterge paneli ağın canlı yetim blok oranını izler.

Bu altyapı tek tek madenciler için değil, havuz işletmecileri içindir. Sovright açık kaynaklı mining-infra deposunda, bulunan blokları yerel P2P’den daha hızlı şekilde ağa dağıtmak için kullanılan bir submitblock aktarım geçidi belgelenir. Bağlanmak için aktarım eşlerinin adreslerini ve bir kimlik doğrulama anahtarını almak üzere doğrudan Sovright ile iletişime geçin (support@sovright.com).

## Kendi Zebra düğümünüze karşı madencilik

Yukarıdaki her şey madencinizi başkasının havuzuna yönlendiriyor. Diğer seçenek, bir düğümü kendiniz çalıştırıp madencilik yazılımınızdan ona iş vermesini istemektir. zcashd 18 Temmuz 2026'da durdurulduğundan, bu bölümde ele alınan düğüm olan [Zebra](/zcash-tech/zebra-full-node) anlamına gelir.

Zebra'ın görevi küçük ve belirgindir: blok şablonları oluşturur ve RPC arayüzü üzerinden çözülen blokları kabul eder. Hash hesaplamasını madencilik yazılımı yapar; birden fazla madenci arasındaki ödülleri paylaşmak ise havuz yazılımının görevidir. Tek başınıza madencilik yaparken bir blok bulup bulamayacağınız, ağın hash oranındaki payınıza bağlıdır; bu bölüm bunu tahmin etmeye çalışmaz. Bu nedenle bu sayfanın giriş bölümü çoğu kullanıcıya tek başına madencilik yapmasını önermez.

Adımlar, 8 Ekim 2026 itibarıyla geçerli olan Zebra Book'taki iki sayfayı izler: [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) ve [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html). Anahtar adları ve varsayılan değerler sürümler arasında değişir; bu nedenle birine güvenmeden önce Book'u kontrol edin.

### Ödülü alacak adresi ayarlayın

Varsayılan ayarları içeren bir yapılandırma dosyası oluşturun, ardından dosyayı düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Madenci adresi gereklidir ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra şeffaf bir P2PKH veya P2SH adresini, bir Sapling adresini ya da Birleşik Adresi kabul eder. Birden fazla alıcısı olan Birleşik Adres için Book, Zebra'ın tek bir alıcıya ödeme yaptığını ve “önce Orchard, sonra Sapling, ardından şeffaf alıcıyı tercih ettiğini” belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenir:

| Anahtar | Ne işe yarar | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madenciliğini yaptığınız her bloğun coinbase girdisine, Zebra'ın kendi işaretçisinden sonra genel bir etiket (örneğin havuz adı) ekler ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bu sınır aşılırsa “Zebra başlatmayı reddeder” |
| `miner_memo` | Ödül çıktısına korumalı bir memo ekler. `extra_coinbase_data`'ın aksine bu herkese açık değildir: yalnızca alıcı adresi için görüntüleme anahtarı olan biri okuyabilir ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gönderildiğinde çalışır. Şeffaf adres kullanıldığında “sessizce etkisiz kalır” |

### RPC bağlantı noktasını açın

Madencilik yazılımı Zebra ile JSON-RPC üzerinden iletişim kurar. Dinleneceği bir adres belirtmediğiniz sürece bu özellik kapalıdır ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

Mainnet'te standart RPC bağlantı noktası 8232'dir. `127.0.0.1` bu bağlantı noktasına yalnızca aynı makineden erişilebilmesini sağlar.

Zebra 2.0.0 sürümünden beri RPC bağlantı noktası, zcashd'ın kullandığına benzer bir yöntem olan çerezle korunur. RPC uç noktası başladığında Zebra çerez dosyasını yazar, kapanırken siler. Varsayılan olarak dosya Zebra'ın önbellek dizininde bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` konumundadır ve tek satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyanın konumunu değiştirir. `rpc.enable_cookie_auth = false` denetimi ve bununla birlikte RPC bağlantı noktasının tek kimlik doğrulama yöntemini kapatır: bağlantı noktasına erişebilen herkes artık çağrı yapabilir.

### Zebra'ı başlatıp eşitlenmesini bekleyin

```bash
zebrad
```

Zebra yapılandırmayı varsayılan konumdan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` seçeneğini verin. Eşitlemenin tamamlanmasını bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) donanım ve disk alanı gereksinimlerini açıklar.

### getblocktemplate ile denetleyin

Madencilik yazılımı iş almak için `getblocktemplate` çağrısını yapar; bu nedenle en hızlı sınama da budur ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Çerez dosyanızın içeriğini `__cookie__:PASSWORD` yerine koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür. Bu alanlar arasında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunur. `extra_coinbase_data` ayarladıysanız Book, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı düğüme yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232` değerini ve çerezdeki kullanıcı adıyla parolayı verin. Book, Zebra'ın “çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini” belirtir ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Book'taki şu iki notu göz önünde bulundurun:

- **s-nomp yalnızca sınama içindir.** Book, s-nomp kurulumunu “deneysel” olarak nitelendirir ve s-nomp'un “NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı olduğunu” belirtir. [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) da s-nomp'un “NU5 veya sonraki ağ yükseltmeleri için resmî olarak güncellenmediğini” ekler ve üretimde madencilik yapanları mevcut yükseltmeleri destekleyen havuz yazılımlarına yönlendirir.
- **Zebra kullanıma hazır bir yığın sunar.** Zebra deposunda, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) konumunda bir Docker Compose kurulumu bulunur. Bu kurulum Zebra'ı bir madencilik havuzuyla ve isterseniz bir CPU madencisiyle birlikte başlatır. İçindeki havuz s-nomp'tur ve ayarını değiştirmezseniz Testnet'te başlar; bu yüzden bunu bileşenlerin nasıl çalıştığını öğrenmenin bir yolu olarak değerlendirin.

### Docker yöntemi

Book'taki en kısa yol, adresin ve RPC bağlantı noktasının ortam değişkenleri olarak verildiği `zfnd/zebra` Docker imajıdır ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). Aşağıdaki komut Book'taki komutun değiştirilmiş hâlidir: RPC bağlantı noktasını yalnızca ana makinenin loopback adresinde yayımlar; böylece diğer makineler bu bağlantı noktasına erişemez.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Bu komut bir Mainnet düğümü başlatır, P2P bağlantı noktasını (8233) Docker ana makinesinde yayımlar ve RPC bağlantı noktasına (8232) yalnızca ana makinenin kendisinden erişilmesini sağlar. Çerez içeriğini şu komutla yazdırın:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0` değerini `ZEBRA_RPC__LISTEN_ADDR` olarak bırakın.** Bu, Zebra'ın kapsayıcı içinde dinlediği adrestir. Docker yayımlanan bir bağlantı noktasını kapsayıcının kendi ağ arayüzüne yönlendirir. Bu nedenle kapsayıcının içinde `127.0.0.1` adresinde dinleyen bir Zebra, ana makineden gelse bile bağlantıyı alamaz. `-p`'ın önündeki `127.0.0.1:`, bağlantı noktasının ağa açılmasını engeller.
- **Book'taki komut**, RPC bağlantı noktasını `-p 8232:8232` ile yayımlar; bu da onu ana makinenin tüm ağ arayüzlerinde açar.
- **Testnet'te deneme yapmak için** `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` değerini ayarlayın, `-p 18233:18233` ve `-p 127.0.0.1:18232:18232` bağlantı noktalarını yayımlayın ve bir Testnet adresi verin. Mainnet adresi Zebra'ın Testnet'te başlamasını engeller; bunun tersi de geçerlidir.

Madencilere ödeme yapmak ve cüzdanı yönetmek bu bölümün kapsamı dışındadır. Cüzdan kullanımı için [Zallet](/zcash-tech/zallet) sayfasına bakın.

## İpuçları ve En İyi Uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Rakamlar ZEC fiyatına, ağın hash oranına ve elektrik ücretlerine göre değişir. Tahminlerde Z15 Pro güncel referans cihazdır.
- **Gizlilik:** Birleşik (`u1…`) adresleri ve hesap gerektirmeyen havuzları tercih edin. Şeffaf ödemeleri vakit kaybetmeden korumalı adreslere aktarın. Adresleri yeniden kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda ve cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarları asla paylaşmayın. ASIC varsayılan kimlik bilgilerini değiştirin.
- **Sorun giderme:** Hisse görünmüyorsa güvenlik duvarını, antivirüsü veya hatalı yapılandırmayı denetleyin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) veya Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge panelindeki hash oranını havuzun bildirdiği hash oranıyla karşılaştırın. Reddedilen veya eskiyen hisseleri inceleyin. Bağlantının kararlı olmasını sağlayın.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynaklardan yararlanın. Soğuk iklimlerde ısıyı yeniden kullanmak maliyetlerin bir kısmını karşılayabilir.
- **Güncellemeler:** Zcash gelişmeye devam ediyor. Ağ değişiklikleri için resmî kaynakları denetleyin.

## İlgili sayfalar

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmaları
- [Zcash Monetary Policy](/zcash-tech/zcash-monetary-policy) — blok ödülleri ve arz
- [Wallets](/using-zcash/wallets) — ödemeler için cüzdan seçin
- [Zebra Full Node](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizlilik odaklı madencilik saha rehberi (evde, barındırılan, kiralık, hesap gerektirmeyen havuzlar)
