<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC’inizi (veya hobi amaçlı GPU’nuzu) bir havuza yönlendirin, işi diğer madencilerle paylaşın ve tek başınıza blok bulmak için yıllarca beklemek yerine düzenli ZEC ödemeler alın.

> **İleri okuma**  
> Evde madenciliği (240 V güç ve ısıyı yeniden kullanma dâhil), hesap açmayı gerektirmeyen / KYC’siz havuzları, korumalı ödemeleri, barındırılan madenciliği ve hash gücü kiralamayı ele alan, gizlilik odaklı tamamlayıcı bir saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Kısaca

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtı (proof of work) kullanır. Ağda ASIC’ler baskındır; bu nedenle GPU’lar çoğunlukla hobi amaçlı kullanım ve test içindir.
* Küçük kurulumlarda tek başına madencilikle blok bulmak nadirdir. Bir havuz, hash gücünü birleştirir ve bulduğu her bloktan size pay öder.
* Üç şeye ihtiyacınız var: Ödemeler için bir Zcash cüzdan adresi, madencilik donanımı ve madencilik yazılımı (ya da ASIC’in yerleşik gösterge paneli).
* Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri vakit kaybetmeden korumalı adreslere aktarın.
* Havuzlar ücret (genellikle %0–3), ödeme yöntemi (PPLNS, PPS+, TIDES vb.), minimum ödeme tutarı, korumalı adres desteği ve sunucu konumu bakımından farklılık gösterir.
* Önce kârlılığı kontrol edin: Madenciliğin kârlı olup olmadığını elektrik fiyatı, donanım maliyeti ve ZEC fiyatı belirler.
* İleri düzey seçenek: Kendi Zebra düğümünüzü çalıştırıp onun `getblocktemplate` RPC’sine karşı madencilik yapın.

## Temel Açıklama

Madencilik, yeni Zcash bloklarının oluşturulma yöntemidir. Madenciler bir Equihash bulmacasını çözmek için yarışır; geçerli çözümü ilk bulan madenci sonraki bloğu ekler ve blok ödülünü kazanır. Ne kadar çok hash gücü (hashrate) sağlarsanız kazanma olasılığınız o kadar artar; ancak bugünkü ağda tek bir ev tipi sistemin kendi başına kazanması neredeyse imkânsızdır.

Madencilik havuzu bu sorunu çözer. Havuz, her madenciye pay adı verilen daha küçük iş parçaları verir. Kabul edilen her pay, hash gücü sağladığınızı kanıtlar. Havuzdaki herhangi biri bir blok bulduğunda ödül, paylara göre bölüştürülür ve bakiyeniz havuzun minimum tutarını aşınca size otomatik ödeme yapılır.

Kurulum, aşağıda adım adım açıklanan beş bölümden oluşur:

1. Ödemeleri alacağınız bir cüzdan adresi.
2. Donanım: Öncelikle bir Equihash ASIC (GPU’lar yalnızca hobi/test amaçlıdır).
3. Bir havuz (hesap gerektiren veya gerektirmeyen seçenekler bulunur).
4. Havuzun Stratum sunucusuna yönlendirilmiş ve kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` ayarlanmış madencilik yazılımı.
5. İzleme: Kabul edilen paylar, hash gücü, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilik için Equihash iş kanıtı algoritmasını kullanan, gizlilik odaklı bir kripto paradır. Zcash madenciliği; hesaplama gücü kullanarak karmaşık matematik problemlerini çözmeyi, işlemleri doğrulamayı ve ağın güvenliğini sağlamayı, karşılığında da ZEC ödülleri kazanmayı içerir. Ağın zorluk seviyesi yüksek olduğundan, çoğu kullanıcı için tek başına madencilik önerilmez. Hash gücünüzü başkalarınınkiyle birleştirerek düzenli ödüller kazanmanın en iyi yolu bir madencilik havuzuna katılmaktır.

Bu rehber, kişisel donanım kullanarak Zcash madenciliğine odaklanır. ASIC’ler GPU’lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatı sonucu etkilediğinden, kârlılığı [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, ZIP 218’i etkinleştirdi. Bu yükseltme, hedef blok süresini 75 saniyeden 25 saniyeye (günde 3.456 blok) indiriyor ve blok sübvansiyonunu 0,52083333 ZEC olarak belirliyor. Her sübvansiyonun %80’i madenciye (~0,4167 ZEC), %12’si coinholder denetimindeki bir fona, %8’i ise Zcash Community Grants’a gidiyor. Bloklar üç kat daha sık geldiği için günlük ihracat, NU7 öncesiyle kabaca aynı düzeyde kalıyor. Yarılanma aralığı 5.040.000 bloktur. Tam takvim için [Zcash Para Politikasına](/zcash-tech/zcash-monetary-policy) bakın.

Madenciler için bunun anlamı, blokların ve havuz paylarının daha sık, ancak her seferinde daha düşük bir ödülle gelmesidir. Günlük ödülden beklenen payınız yine de kendi hash gücünüzün tüm ağın hash gücüne oranına bağlıdır.

## Gereksinimler

### Donanım

**ASIC ile madencilik (önerilir):**

- Equihash uyumlu ASIC’ler; örneğin Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) veya önceki Z15 serisi cihazlar.
- Güncel tam boyutlu Equihash ASIC’ler genellikle özel bir 200–240 V elektrik devresi gerektirir (kurutucu priziyle benzer). Sürekli yükü ve uygun elektrik tesisatını planlayın.
- Bu makineler gürültülüdür (~75 dB) ve ciddi miktarda ısı üretir. Garaj, atölye veya açık alan gibi özel kullanım alanları için uygundur. Daha serin aylarda ısı, mekânı ısıtmak için yeniden kullanılabilir.
- Güvenilir satıcılardan alın. Daha küçük ve düşük güçlü, ev kullanımına uygun yeni cihazlar geliştiriliyor; satın almadan önce teknik özellikleri doğrulayın.

**GPU ile madencilik (yalnızca hobi/test amaçlı):**

- En az 4 GB VRAM belleğe sahip NVIDIA veya AMD GPU’lar (ör. RTX 3060 veya benzeri).
- ASIC’lere kıyasla çok daha verimsizdir. Çok GPU’lu sistemler makul düzeyde hash gücüne ulaşabilir, ancak kârlılık bakımından rekabetçi değildir.
- Uygun bir anakart, yeterli güce sahip bir PSU ve iyi soğutma gerekir.

**Genel:** Kurulum/izleme için istikrarlı internet bağlantısı ve bir bilgisayar gerekir. Ağda ASIC’ler baskındır.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (istikrar için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC’ler için: Üreticinin yerleşik yazılımını/gösterge panelini kullanın (ör. Bitmain web arayüzü).
  - GPU’lar için: lolMiner (AMD/NVIDIA destekler), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödeme almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (mobil/masaüstü), Zkool (mobil/masaüstü).
  - Havuz destekliyorsa, korumalı ödemeler için birleşik adresi (`u1…`) tercih edin.
  - Şeffaf (`t1…`) adresler daha basittir, ancak gizlilikleri daha düşüktür — vakit kaybetmeden korumalı adreslere aktarın.
  - [wallets](/using-zcash/wallets) adresinden indirin. Kurtarma ifadenizi güvenli bir şekilde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatlice hesaplayın. Bir Z15 Pro sürekli olarak yaklaşık 2,8 kW güç çeker.
- **Antivirüs:** Madencileri tehdit olarak işaretleyebileceğinden kurulum sırasında devre dışı bırakın.
- **Gizlilik notları:** Yeni çıkarılan coin’lerin zincir üstünde satın alma geçmişi yoktur. Zincir dışı sinyaller (donanım satın alma kayıtları, elektrik faturaları, havuza bağlanan IP adresi) yine de mevcut olabilir. Uygulanabilir olduğunda, hesap gerektirmeyen havuzları ve korumalı ödemeleri tercih edin.

## Madencilik Havuzuna Katılmak İçin Adım Adım Rehber

### 1. Adım: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesi [wallets](/using-zcash/wallets) üzerinden bir cüzdan indirip yükleyin.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli bir şekilde yedekleyin.
3. Bir alım adresi oluşturun. Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) bir adresi tercih edin. Adresi not edin.
4. Şeffaf bir adres (`t1…`) kullanıyorsanız, bunu yalnızca madencilik için kullanın ve fonları vakit kaybetmeden korumalı adreslere aktarın.

### 2. Adım: Donanımınızı Hazırlayın

**ASIC’ler için:**

1. ASIC’i uygun bir 200–240 V elektrik devresine ve Ethernet’e bağlayın.
2. Bir ağ tarayıcısı veya üreticinin aracıyla IP adresini bulun.
3. Web gösterge paneline erişin (varsayılan kimlik bilgileri genellikle root/root olur — bunları değiştirin).

**GPU’lar için (yalnızca hobi amaçlı):**

1. GPU’ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyiminiz varsa hız aşırtma yapın (istikrar için MSI Afterburner kullanın; verimlilik amacıyla çekirdek saat hızını +100-200, bellek saat hızını -500 olarak ayarlamayı deneyin).

> **Uyarı:** Yeterli havalandırma olduğundan emin olun. Madencilik ciddi miktarda ısı üretir. Test etmek için küçük başlayın.

### 3. Adım: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları, işi dağıtır ve ödülleri sağladığınız hash gücüne göre paylaşır. Ücretlere (genellikle %0–3), ödeme yöntemine, minimum ödeme tutarına, korumalı/birleşik adres desteğine, sunucu konumuna (düşük gecikme), güvenilirliğe ve hesap ya da KYC gerekip gerekmediğine göre seçim yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, minimum ödeme tutarları ve kurallar değişebilir — her havuzun sitesinden doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (tek başına madencilik seçeneği mevcut), kayıt gerekmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı ödeme, birden fazla coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, dünya genelinde sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC’lere uygun.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından işletilen profesyonel Zcash madencilik havuzu. PPLNS ödemeleri kullanır, şeffaf ödül takibi ve kurumsal düzeyde destek sunar. Kurumsal ve büyük ölçekli ASIC madencilerine en uygun seçenektir; hesap doğrulaması gerektirir.
- **Luxor**: FPPS seçenekleri bulunan köklü bir havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerine kurulmuş ve herkese açık bir testnet olarak işletilen Zcash havuzu. Henüz gerçek ZEC ödemesi yapılmıyor; bu nedenle gelir kaynağı olarak değil, kurulumunuzu test etmenin bir yolu olarak değerlendirin. Ayrıntılar için aşağıdaki özel bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve hesap gerektirmeyen daha küçük seçenekler.

Önce hesap gerektirmeyen / KYC’siz havuzları (korumalı coinbase veya `u1` ödemesi sunan seçenekler dâhil) listeleyen, gizlilik odaklı bir rehber için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Merkeziyetsizliği desteklemek için uygulanabilir olduğunda daha küçük havuzları tercih edin. Güncel Stratum uç noktalarını, ücretleri ve ödeme kurallarını daima havuzun kendi sitesinden doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesap gerektirmeyen havuzlar için Stratum adresini not edin).
2. Gerekliyse hesap oluşturun; değilse doğrudan cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgeniz için havuzun Stratum sunucusunu ve portunu not edin.

### 4. Adım: Madencilik Yazılımını Yükleyip Yapılandırın

**ASIC’ler için (örnek: Bitmain Antminer):**

1. Web gösterge paneline giriş yapın.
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

### 5. Adım: Madenciliği Başlatın ve İzleyin

1. Madenciyi başlatın: Havuza bağlanıp pay göndermeye başlayacaktır.
2. Şu yollarla izleyin:
   - Havuz gösterge paneli (hesap gerektirmeyen havuzlarda cüzdan adresinizi arayın): Hash gücü, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: Hatalar, sıcaklık (üreticinin belirlediği sınırlar içinde tutun).
   - Araçlar: Uzaktan sistem yönetimi için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Çoğu havuz, minimum tutara (ör. 0,05 ZEC) ulaştığınızda otomatik ödeme yapar. Havuzun kurallarını kontrol edin.

## Foundry Zcash Havuzunu İzleme

Foundry Zcash Havuzu kullanıcıları için:

- Madenci performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin çalışanlar
  - Bildirilen hash gücü
  - Kabul edilen paylar
  - Tahmini ödüller
  - Ödeme durumu

Foundry, PPLNS ödül modeli kullandığından, madencilik ödülleri yalnızca anlık hash gücüne değil, havuzun ödül döneminde sağlanan paylara bağlıdır.

Önerilen izleme uygulamaları:

- ASIC gösterge panelindeki hash gücünü Foundry tarafından bildirilen hash gücüyle karşılaştırın.
- Reddedilen veya zaman aşımına uğramış payları ya da bağlantı kararsızlığını araştırın.
- Kesintiler gönderilen payları ve olası ödülleri azalttığından, ağ bağlantısını istikrarlı tutun.

## Hash Gücü Edinmenin Diğer Yolları

- **Barındırılan madencilik:** Makine size aittir; tesis güç, soğutma ve çoğu zaman onarımlarla ilgilenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırılan madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hash gücü kiralama:** Bir pazaryerinden Equihash hash gücü kiralayıp bunu bir havuza yönlendirin. Donanımı barındırmanız gerekmez, ancak maliyetler kazancı aşabilir ve fiyatlar değişebilir. [minezec.org hash gücü kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Testnet Havuzu ve Aktarım Ağı

Sovright (sovright.com), Stratum V2 madencilik havuzu ve ayrı bir blok aktarım ağı işletir. Bunlar farklı işler yaptığından, aşağıda ayrı ayrı ele alınmıştır.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu ana ağda değil, herkese açık bir Zcash test ağında (NU6, Stratum V2) çalışır. Test ağı gerçek ZEC ödemesi yapmaz. Madenci yapılandırmanızı test etmek için kullanın; kazanç elde etmek için değil.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencisini havuza yönlendirin; paylarınız canlı gösterge panelinde görünür.
- Sovright, havuzun işlerini olduğu gibi almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 proxy’si de yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencinizi doğrudan havuza değil, proxy’ye yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1` gibi bir çalışan adı kullanın.

- Sovright şeffaflık sayfasında, korumalı işlemleri filtreleyen bazı havuzların aksine, “tümünü dâhil et” politikası uygulandığı belirtiliyor. Her blok için imzalı bir tasdik yayımlanır; böylece politika bağımsız olarak doğrulanabilir.
- Örnek gösterge paneli verileri yerine kendi çalışanlarınızı izlemek için mining.sovright.com adresinde hesap oluşturun (Google veya e-posta ile giriş).

### Aktarım Ağı (relay.sovright.com)

Sovright ayrıca Zcash ana ağında herkese açık bir blok aktarım ağı işletir. Bir havuz blok bulduğunda, bu bloğun ağın geri kalanına ne kadar hızlı ulaştığı, bloğun ne sıklıkta yetim kaldığını belirler. Yani blok yayılma yarışını kaybeder ve ödülü alınamaz. Aktarım ağı, ileri hata düzeltmeli kompakt blok aktarımını kullanarak blokları dört bölgeye iletir.

Herkese açık gösterge paneli bu etkiyi canlı olarak gösterir: Aktarım ağına bağlı bölgeler yeni blokları, sıradan eşler arası dedikodunun gerektirdiği sürenin yarısından çok daha kısa sürede görür. Gösterge paneli ayrıca ağın canlı yetim blok oranını da izler.

Bu altyapı, bireysel madenciler için değil, havuz işletmecileri içindir. Sovright açık kaynaklı mining-infra deposunda, bulunan blokları yerel eşler arası bağlantıdan daha hızlı şekilde ağa yaymak için kullanılan submitblock aktarım ağ geçidi belgelenmiştir. Bağlanmak için aktarım ağı eş adreslerini ve bir kimlik doğrulama anahtarını almak üzere doğrudan Sovright ile iletişime geçin (support@sovright.com).

## Kendi Zebra düğümünüzde madencilik

Yukarıdaki her şey, madencinizi başka birinin havuzuna yönlendiriyor. Diğer seçenek, düğümü kendiniz çalıştırıp madencilik yazılımınızın ondan iş istemesini sağlamaktır. zcashd 18 Temmuz 2026'da durdurulduğundan, bu bölümün ele aldığı düğüm [Zebra](/zcash-tech/zebra-full-node) anlamına gelir.

Zebra'ın görevi küçük ve belirgindir: blok şablonları oluşturur ve RPC arayüzü üzerinden çözülen blokları kabul eder. Hash hesaplamasını madencilik yazılımı yapar; ödülleri birden fazla madenci arasında paylaştırma işi ise havuz yazılımına aittir. Tek başınıza madencilik yaparken bir blok bulup bulamayacağınız, ağın hash oranındaki payınıza bağlıdır; bu bölüm bunu tahmin etmeye çalışmaz. Bu nedenle bu sayfanın giriş kısmında çoğu kullanıcıya tek başına madencilik önerilmemektedir.

Adımlar, 8 Ekim 2026 itibarıyla geçerli olan iki Zebra Book sayfasını izliyor: [ZcashZebra](https://zebra.zfnd.org/user/mining.html) ile Madencilik ve [Zebra ile Docker](https://zebra.zfnd.org/user/mining-docker.html)'te Madencilik. Anahtar adları ve varsayılan değerler sürümler arasında değiştiğinden, bunlara güvenmeden önce Book'u kontrol edin.

### Ödülün gönderileceği adresi ayarlayın

Varsayılan ayarlarla bir yapılandırma dosyası oluşturun, ardından dosyayı düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Bir madenci adresi gereklidir ([Book: Madenci adresi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra şeffaf bir P2PKH veya P2SH adresini, bir Sapling adresini ya da Birleşik Adres'i (Unified Address) kabul eder. Birden fazla alıcısı olan Birleşik Adres için Book, Zebra'ın tek bir alıcıya ödeme yaptığını ve “önce Orchard, ardından Sapling, sonra da şeffaf alıcıyı tercih ettiğini” belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenebilir:

| Anahtar | İşlevi | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madenciliğini yaptığınız her bloğun coinbase girdisine, Zebra'ın kendi işaretçisinden sonra havuz adı gibi herkese açık bir etiket ekler ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bu sınır aşılırsa “Zebra başlamayı reddeder” |
| `miner_memo` | Ödül çıktısına korumalı bir memo ekler. `extra_coinbase_data`'dan farklı olarak bu herkese açık değildir: yalnızca alıcı adresin görüntüleme anahtarına (viewing key) sahip biri okuyabilir ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gönderildiğinde çalışır. Şeffaf adres kullanıldığında “sessizce etkisiz kalır” |

### RPC bağlantı noktasını açın

Madencilik yazılımı, JSON-RPC üzerinden Zebra ile iletişim kurar. Dinleyeceği bir adres belirtmediğiniz sürece bu bağlantı kapalı kalır ([Book: RPC bölümü](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

Mainnet'te standart RPC bağlantı noktası 8232'dir. `127.0.0.1`, bu bağlantı noktasına yalnızca aynı makineden erişilebilmesini sağlar.

Zebra 2.0.0 sürümünden beri RPC bağlantı noktası, zcashd'ın kullandığı yönteme benzer bir çerezle korunuyor. RPC uç noktası başlatıldığında Zebra çerezi yazar, kapanırken de siler. Varsayılan olarak dosya Zebra önbellek dizininde bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` konumundadır ve tek satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyanın konumunu değiştirir. `rpc.enable_cookie_auth = false` denetimi kapatır; böylece RPC bağlantı noktasındaki tek kimlik doğrulama yöntemini de devre dışı bırakır. Bu durumda bağlantı noktasına erişebilen herkes buraya istek gönderebilir.

### Zebra'ı başlatın ve eşitlenmesini bekleyin

```bash
zebrad
```

Zebra yapılandırmayı varsayılan konumdan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` seçeneğini iletin. Eşitlemenin tamamlanmasını bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Book: Zebra'yı çalıştırma](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Tam Düğüm](/zcash-tech/zebra-full-node), donanım ve disk alanı gereksinimlerini açıklar.

### getblocktemplate ile denetleyin

`getblocktemplate`, madencilik yazılımının iş almak için yaptığı çağrıdır; bu nedenle en hızlı denetim yöntemidir ([Book: Kurulumu test etme](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Çerez dosyanızın içeriğini `__cookie__:PASSWORD` yerine koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür. Bu alanlar arasında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunur. `extra_coinbase_data` ayarını yaptıysanız Book, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı bu düğüme yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232` değerini ve çerezdeki kullanıcı adıyla parolayı verin. Book, Zebra'ın “çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini” belirtir ([Book: Madencilik havuzu çalıştırma](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Book'tan iki not:

- **s-nomp yalnızca test amaçlıdır.** Book, s-nomp kurulumunu “deneysel” olarak nitelendiriyor ve s-nomp'un “NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı olduğunu” belirtiyor. [Testnet kılavuzu](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ayrıca s-nomp'un “NU5 veya sonraki ağ yükseltmeleri için resmî olarak güncellenmediğini” söylüyor ve üretim ortamındaki madenciler için güncel yükseltmeleri destekleyen havuz yazılımlarını öneriyor.
- **Zebra kullanıma hazır bir yazılım yığını sunar.** Zebra deposunda, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) içinde yer alan bir Docker Compose kurulumu bulunur. Bu kurulum, Zebra'ı bir madencilik havuzuyla ve isterseniz bir CPU madencisiyle birlikte başlatır. İçindeki havuz s-nomp'tur ve ayarını değiştirmezseniz Testnet'te başlar; bu nedenle kurulumu bileşenlerin nasıl çalıştığını öğrenmenin bir yolu olarak değerlendirin.

### Docker yöntemi

Book'un en kısa yolu, adresi ve RPC bağlantı noktasını ortam değişkenleri olarak ileterek `zfnd/zebra` Docker imajını kullanmaktır ([Book: Zebra ile Docker](https://zebra.zfnd.org/user/mining-docker.html)'te madencilik). Aşağıdaki komut, Book'taki komutun tek bir değişiklik yapılmış hâlidir: RPC bağlantı noktasını yalnızca ana makinenin loopback adresinde yayımlar; böylece diğer makineler bu bağlantı noktasına erişemez.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Bu komut bir Mainnet düğümü başlatır, P2P bağlantı noktasını (8233) Docker ana makinesinde yayımlar ve RPC bağlantı noktasına (8232) yalnızca ana makinenin kendisinden erişilebilmesini sağlar. Çerezi yazdırmak için:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0` değerini `ZEBRA_RPC__LISTEN_ADDR` içinde tutun.** Bu, Zebra'ın kapsayıcı içinde dinlediği adrestir. Docker, yayımlanan bir bağlantı noktasını kapsayıcının kendi ağ arayüzüne yönlendirir. Bu nedenle kapsayıcı içinde `127.0.0.1` üzerinde dinleyen bir Zebra, ana makineden gelse bile bağlantıyı almaz. `-p` önündeki `127.0.0.1:`, bağlantı noktasının ağa açılmasını engeller.
- **Book'taki komut**, RPC bağlantı noktasını `-p 8232:8232` ile yayımlar; bu da ana makinenin tüm ağ arayüzlerinde bağlantı noktasını açar.
- **Testnet'te deneme yapmak için** `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` ayarını yapın, `-p 18233:18233` ve `-p 127.0.0.1:18232:18232` bağlantı noktalarını yayımlayın ve bir Testnet adresi belirtin. Mainnet adresi, Zebra'ın Testnet'te başlamasını engeller; bunun tersi de geçerlidir.

Madencilere ödeme yapmak ve cüzdanı yönetmek bu bölümün kapsamı dışındadır. Cüzdan tarafı için [Zallet](/zcash-tech/zallet) sayfasına bakın.

## İpuçları ve en iyi uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org hesaplayıcısı](https://minezec.org/calculator/)). Rakamlar ZEC fiyatına, ağın hash oranına ve elektrik tarifelerine göre değişir. Tahminler için mevcut referans cihaz Z15 Pro'tir.
- **Gizlilik:** Birleşik (`u1…`) adresleri ve hesap gerektirmeyen havuzları tercih edin. Şeffaf adreslere yapılan ödemeleri hızla korumalı hâle getirin. Adresleri tekrar kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda ve cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarlarınızı asla paylaşmayın. ASIC cihazlarının varsayılan kimlik bilgilerini değiştirin.
- **Sorun giderme:** Pay alınamıyorsa güvenlik duvarını, antivirüsü veya yanlış yapılandırmayı kontrol edin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ya da Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge panelindeki hash oranını havuzun bildirdiği hash oranıyla karşılaştırın. Reddedilen veya eskiyen payları inceleyin. Bağlantının kararlı kalmasını sağlayın.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynaklar kullanın. Soğuk iklimlerde ısıyı yeniden kullanmak maliyetin bir kısmını karşılayabilir.
- **Güncellemeler:** Zcash gelişmeye devam ediyor. Ağ değişiklikleri için resmî kaynakları kontrol edin.

## İlgili sayfalar

- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmaları
- [Zcash Para Politikası](/zcash-tech/zcash-monetary-policy) — blok ödülleri ve arz
- [Cüzdanlar](/using-zcash/wallets) — ödemeler için bir cüzdan seçin
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizlilik odaklı madencilik saha rehberi (evde madencilik, barındırılan madencilik, kiralama, hesapsız havuzlar)
