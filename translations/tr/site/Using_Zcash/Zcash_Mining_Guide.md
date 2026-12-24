<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC'inizi (veya hobi amaçlı GPU'nuzu) bir havuza yönlendirin, diğer madencilerle işi paylaşın ve tek başınıza bir blok bulmak için yıllarca beklemek yerine düzenli ZEC ödemeler alın.

> **Daha fazla okuma**  
> Evde madenciliği (240 V güç ve ısı yeniden kullanımı dâhil), hesap gerektirmeyen / KYC'siz havuzları, korumalı ödemeleri, barındırılan madenciliği ve hashrate kiralamayı kapsayan, gizlilik odaklı tamamlayıcı bir saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Kısaca

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtını kullanır. ASIC'ler ağa hâkimdir; bu nedenle GPU'lar çoğunlukla hobiciler ve test için kullanılır.
* Küçük kurulumlarda tek başına madencilik nadiren blok bulur. Bir havuz hashrate'i birleştirir ve bulduğu her bloktan size pay öder.
* Üç şeye ihtiyacınız vardır: Ödemeler için bir Zcash cüzdan adresi, madencilik donanımı ve madencilik yazılımı (veya ASIC'in yerleşik gösterge paneli).
* Havuz destekliyorsa korumalı ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri gecikmeden korumalı hâle getirin.
* Havuzlar ücret (genellikle %0–3), ödeme yöntemi (PPLNS, PPS+, TIDES vb.), asgari ödeme, korumalı destek ve sunucu konumu bakımından farklılık gösterir.
* Önce kârlılığı kontrol edin: Elektrik fiyatı, donanım maliyeti ve ZEC fiyatı, madenciliğin kârlı olup olmadığını belirler.
* Gelişmiş yol: Kendi Zebra veya [Zakura](/zcash-tech/zakura-node) düğümünüzü çalıştırın ve onun `getblocktemplate` RPC'sine karşı madencilik yapın.

## Temel Açıklama

Madencilik, yeni Zcash blokların oluşturulma yöntemidir. Madenciler Equihash bulmacasını çözmek için yarışır; ilk geçerli çözüm bir sonraki bloğu ekler ve blok ödülünü kazanır. Katkıda bulunduğunuz hashrate ne kadar fazlaysa o kadar sık kazanırsınız, ancak günümüz ağında tek bir ev tipi cihazın tek başına kazanması neredeyse imkânsızdır.

Bir madencilik havuzu bunu çözer. Havuz, her madenciye share adı verilen daha küçük iş parçaları verir. Kabul edilen her share, hashrate katkısında bulunduğunuzu kanıtlar. Havuzdaki herhangi biri blok bulduğunda ödül share'lere göre bölünür ve bakiyeniz havuzun asgari tutarını geçtiğinde otomatik olarak ödeme alırsınız.

Kurulumun, aşağıda adım adım ele alınan beş bölümü vardır:

1. Ödemeleri almak için bir cüzdan adresi.
2. Donanım: Başlıca bir Equihash ASIC (GPU'lar yalnızca hobi/test için).
3. Bir havuz (hesaplı veya hesapsız seçenekler vardır).
4. Kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` ile havuzun stratum sunucusuna yönlendirilmiş madencilik yazılımı.
5. İzleme: Kabul edilen share'ler, hashrate, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilik için Equihash iş kanıtı algoritmasını kullanan gizlilik odaklı bir kripto para birimidir. Zcash madenciliği; karmaşık matematiksel problemleri çözmek, işlemleri doğrulamak ve karşılığında ZEC ödülleri elde etmek için hesaplama gücü kullanmayı içerir. Ağın yüksek zorluğu nedeniyle, çoğu kullanıcı için tek başına madencilik önerilmez. Bir madencilik havuzuna katılmak, hash gücünüzü başkalarınınkiyle birleştirerek tutarlı ödüller elde etmenin en iyi yoludur.

Bu rehber, kişisel donanımla Zcash madenciliğine odaklanır. ASIC'ler GPU'lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatının tümü sonucu değiştirdiğinden, [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kârlılığı kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, hedef blok süresini 75 saniyeden 25 saniyeye (günde 3.456 blok) indiren ve blok sübvansiyonunu 0,52083333 ZEC olarak belirleyen ZIP 218'i etkinleştirdi. Her sübvansiyonun %80'i madenciye (~0,4167 ZEC), %12'si coinholder kontrollü bir fona ve %8'i Zcash Community Grants'e gider. Bloklar üç kat daha sık geldiği için günlük arz, NU7 öncesiyle yaklaşık aynı kalır. Yarılanma aralığı 5.040.000 ব্লoktür. Tam takvim için [Zcash Para Politikası](/start-here/zcash-monetary-policy) sayfasına bakın.

Bir madenci için bu, blokların ve havuz share'lerinin daha sık ancak daha küçük ödüllerle gelmesi anlamına gelir. Günlük ödülden beklenen payınız yine hashrate'inizin tüm ağa kıyasına bağlıdır.

## Gereksinimler

### Donanım

**ASIC Madenciliği (önerilir):**

- Equihash uyumlu ASIC'ler; örneğin Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) veya önceki Z15 serisi cihazlar.
- Güncel tam boyutlu Equihash ASIC'ler genellikle özel bir 200–240 V devre (çamaşır kurutucu prizi benzeri) gerektirir. Sürekli yük ve doğru elektrik tesisatı planlayın.
- Bu makineler gürültülüdür (~75 dB) ve önemli miktarda ısı üretir. Garaj, atölye veya dış mekân gibi özel alanlar için uygundur. Isı, soğuk aylarda mekân ısıtmak için yeniden kullanılabilir.
- Güvenilir kaynaklardan satın alın. Geliştirme aşamasında olan daha küçük/düşük güçlü ev tipi cihazlar vardır; satın almadan önce teknik özellikleri doğrulayın.

**GPU Madenciliği (yalnızca hobi / test):**

- En az 4 GB VRAM belleğe sahip NVIDIA veya AMD GPU'lar (ör. RTX 3060 veya benzeri).
- ASIC'lerden çok daha az verimlidir. Çoklu GPU sistemleri mütevazı hashrate'lere ulaşabilir, ancak kârlılık açısından rekabetçi değildir.
- Uygun bir anakart, yeterli PSU ve iyi soğutma gerektirir.

**Genel:** Kararlı internet ve kurulum/izleme için bir bilgisayar gerekir. ASIC'ler ağa hâkimdir.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (kararlılık için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC'ler için: Üreticinin yerleşik ürün yazılımını/gösterge panelini kullanın (ör. Bitmain web arayüzü).
  - GPU'lar için: lolMiner (AMD/NVIDIA destekler), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödemeleri almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (Mobil/Masaüstü), Zkool (mobil/masaüstü).
  - Havuz destekliyorsa korumalı ödemeler için birleşik bir adresi (`u1…`) tercih edin.
  - Şeffaf (`t1…`) adresler daha basittir ancak daha az gizlidir — bunları gecikmeden korumalı hâle getirin.
  - [wallets](/using-zcash/wallets) adresinden indirin. Kurtarma ifadenizi güvenli biçimde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatle hesaplayın. Bir Z15 Pro sürekli olarak ~2,8 kW çeker.
- **Antivirüs:** Madencileri tehdit olarak işaretleyebileceği için kurulum sırasında devre dışı bırakın.
- **Gizlilik notları:** Yeni çıkarılmış coin'lerin zincir üstünde satın alma geçmişi yoktur. Zincir dışı sinyaller (donanım satın alma kayıtları, elektrik faturaları, havuza ait IP adresi) yine de mevcut olabilir. Uygun olduğunda hesapsız havuzları ve korumalı ödemeleri tercih edin.

## Bir Madencilik Havuzuna Katılmak İçin Adım Adım Rehber

### Adım 1: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesinden [wallets](/using-zcash/wallets) bir cüzdan indirin ve kurun.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli biçimde yedekleyin.
3. Bir alıcı adresi oluşturun. Havuz destekliyorsa korumalı ödemeler için birleşik bir (`u1…`) adres tercih edin. Adresi not edin.
4. Şeffaf bir adres (`t1…`) kullanıyorsanız, bunu yalnızca madencilik için kullanın ve fonları gecikmeden korumalı hâle getirin.

### Adım 2: Donanımınızı Hazırlayın

**ASIC'ler için:**

1. ASIC'i uygun bir 200–240 V güç devresine ve Ethernet'e bağlayın.
2. IP adresini ağ tarayıcısı veya üreticinin aracıyla bulun.
3. Web gösterge paneline erişin (varsayılan kimlik bilgileri genellikle root/root'tur — bunları değiştirin).

**GPU'lar için (yalnızca hobi):**

1. GPU'ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyimliyseniz hız aşırtma yapın (kararlılık için MSI Afterburner kullanın; verimlilik için +100-200 çekirdek saati, -500 bellek hedefleyin).

> **Uyarı:** Uygun havalandırma sağlayın. Madencilik önemli miktarda ısı üretir. Test etmek için küçük başlayın.

### Adım 3: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları işi dağıtır ve ödülleri katkıda bulunduğunuz hashrate'e göre paylaşır. Ücretlere (genellikle %0–3), ödeme yöntemine, asgari ödemeye, korumalı/birleşik desteğine, sunucu konumuna (düşük gecikme), güvenilirliğe ve hesap veya KYC gerekip gerekmediğine göre seçim yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, asgari ödeme tutarları ve kurallar değişir — bunları her havuzun sitesinden doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (tek başına seçenek mevcuttur), kayıt gerekmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı, çoklu coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, küresel sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC dostu.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından işletilen profesyonel bir Zcash madencilik havuzu. PPLNS ödemeleri kullanır, şeffaf ödül takibi ve kurumsal düzeyde destek sunar. Kurumsal ve büyük ölçekli ASIC madencileri için en uygunudur; hesap doğrulaması gerektirir.
- **Luxor**: FPPS seçeneklerine sahip köklü bir havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerinde kurulu, herkese açık testnet olarak işletilen bir Zcash havuzu. Henüz gerçek ZEC ödemeleri yoktur; bu nedenle bunu kazanç kaynağı olarak değil, kurulumunuzu test etmenin bir yolu olarak görün. Ayrıntılar için aşağıdaki özel bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve daha küçük hesapsız seçenekler.

Korumalı coinbase veya `u1` ödemeleri olan seçenekler dâhil, hesapsız / KYC'siz havuzları önce listeleyen gizlilik odaklı bir dizin için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Merkeziyetsizliği desteklemek için uygun olduğunda daha küçük havuzları tercih edin. Güncel stratum uç noktalarını, ücretleri ve ödeme kurallarını daima havuzun kendi sitesinden doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesapsız havuzlar için stratum adresini not edin).
2. Gerekliyse hesap oluşturun veya yalnızca cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgeniz için havuzun stratum sunucusunu ve bağlantı noktasını not edin.

### Adım 4: Madencilik Yazılımını Kurun ve Yapılandırın

**ASIC'ler için (örnek: Bitmain Antminer):**

1. Web gösterge panelinde oturum açın.
2. Miner Configuration bölümüne gidin.
3. Havuz ayrıntılarını ekleyin:
   - URL: `stratum+tcp://zec.2miners.com:1010` (veya havuzun önerdiği uç nokta)
   - Kullanıcı adı: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Parola: `x` (veya havuzun belirttiği şekilde)
4. Madenciyi kaydedin ve yeniden başlatın.

**GPU'lar için (örnek: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS` yerine ZEC adresinizi yazın ve bir worker adı belirleyin. Mevcut olduğunda bölgesel sunucuları kullanın (ör. `eu.zec.2miners.com:1010`).

**Diğer yazılımlar için (ör. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** 10–15 dakika çalıştırın; kabul edilen share'ler ve hashrate için konsolu kontrol edin.

### Adım 5: Madenciliği Başlatın ve İzleyin

1. Madenciyi başlatın: Havuzla bağlanacak ve share göndermeye başlayacaktır.
2. Şunlar üzerinden izleyin:
   - Havuz gösterge paneli (hesapsız havuzlarda cüzdan adresiyle arayın): hashrate, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: hatalar, sıcaklık (üretici sınırları içinde tutun).
   - Araçlar: Uzaktan rig yönetimi için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Çoğu havuz asgari tutara ulaştığınızda (ör. 0,05 ZEC) otomatik ödeme yapar. Havuz kurallarını kontrol edin.

### Foundry Zcash Pool İzleme

Foundry Zcash Pool kullanıcıları için:

- Madenci performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin worker'lar
  - Bildirilen hashrate
  - Kabul edilen share'ler
  - Tahmini ödüller
  - Ödeme durumu

Foundry, PPLNS ödül modelini kullandığından madencilik ödülleri yalnızca anlık hashrate'e değil, havuzun ödül penceresi boyunca katkıda bulunulan share'lere bağlıdır.

Önerilen izleme uygulamaları:

- ASIC gösterge paneli hashrate'ini Foundry tarafından bildirilen hashrate ile karşılaştırın.
- Reddedilen share'leri, bayat share'leri veya bağlantı kararsızlığını inceleyin.
- Kesinti, gönderilen share'leri ve potansiyel ödülleri azalttığından ağ bağlantısını kararlı tutun.

## Hashrate Elde Etmenin Diğer Yolları

- **Barındırılan madencilik:** Makinenin sahibi sizsiniz; bir tesis elektrik, soğutma ve çoğu zaman onarımları üstlenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırılan madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hashrate kiralama:** Bir pazaryerinden Equihash hashrate kiralayın ve bir havuza yönlendirin. Barındırılacak donanım yoktur, ancak maliyetler kazancı aşabilir ve fiyatlar değişkendir. [minezec.org hashrate kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Testnet Havuzu ve Aktarma Ağı

Sovright (sovright.com), bir Stratum V2 madencilik havuzu ve ayrı bir blok aktarma ağı işletir. Farklı görevleri olduğundan aşağıda ayrı ayrı ele alınmıştır.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu, mainnet'te değil, herkese açık bir Zcash testnet'te (NU6, Stratum V2) çalışır. Testnet gerçek ZEC ödemez. Bunu kazanç elde etmek için değil, madenci yapılandırmanızı test etmek için kullanın.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencisini havuza yönlendirin; share'leriniz canlı gösterge panelinde görünür.
- Sovright ayrıca, yalnızca havuzun işlerini almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 proxy yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencinizi doğrudan havuz yerine proxy'ye yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1` gibi bir worker adı kullanarak.

- Sovright şeffaflık sayfası, korumalı işlemleri filtreleyen bazı havuzların aksine, korumalı işlemler için “tümünü dâhil et” politikası belirtir. Politikanın bağımsız olarak kontrol edilebilmesi için her blok imzalı bir tasdik alır.
- Örnek gösterge paneli verileri yerine kendi worker'larınızı takip etmek için mining.sovright.com'da (Google veya e-posta ile oturum açma) hesap oluşturun.

### Aktarma Ağı (relay.sovright.com)

Sovright, Zcash mainnet üzerinde ayrıca herkese açık bir blok aktarma ağı işletir. Bir havuz blok bulduğunda, bu bloğun ağın geri kalanına ne kadar hızlı ulaştığı orphan olup olmayacağını belirler; yani yayılım yarışını kaybeder ve ödülü kaybedilir. Aktarma, ileri hata düzeltmeli kompakt blok aktarmayı kullanarak blokları dört bölge arasında iletir.

Herkese açık gösterge paneli etkiyi canlı olarak gösterir: Aktarmaya bağlı bölgeler, yeni blokları normal eşten eşe dedikodunun gerektirdiği sürenin yarısından çok daha kısa sürede görür ve gösterge paneli ağın canlı orphan oranını izler.

Bu, bireysel madenciler için değil, havuz operatörleri için altyapıdır. Sovright açık kaynaklı mining-infra deposu, bulunan blokları yerel P2P'den daha hızlı biçimde ağa yaymak için bir submitblock aktarma ağ geçidini belgeler. Bağlanmak için aktarma eş adresleri ve bir kimlik doğrulama anahtarı almak üzere doğrudan Sovright (support@sovright.com) ile iletişime geçin.

## Kendi Zebra düğümünüzle (node) madencilik

Yukarıdaki her şey madencinizi başka birinin havuzuna yönlendirir. Diğer yol, bir düğümü kendiniz çalıştırmak ve madencilik yazılımınızın iş istemesini sağlamaktır. zcashd 18 Temmuz 2026 tarihinde durdurulduğundan, bu, bu bölümün ele aldığı düğüm olan [Zebra](/zcash-tech/zebra-full-node) anlamına gelir.

Zebra'ün görevi küçük ve özeldir: Blok şablonları oluşturur ve RPC arayüzü üzerinden çözülmüş blokları kabul eder. Karma işlemi madencilik yazılımı tarafından yapılır ve ödüllerin birkaç madenci arasında paylaşılması havuz yazılımının işidir. Tek başına madenciliğin bir blok bulup bulamayacağı, ağın karma oranındaki (hash rate) payınıza bağlıdır; bu bölüm bunu tahmin etmeye çalışmaz. Bu nedenle bu sayfanın giriş kısmı, çoğu kullanıcı için tek başına madenciliği önermez.

Adımlar, 8 Ekim 2026 itibarıyla iki Zebra Book sayfasını, [Zcash ile Madencilik Zebra](https://zebra.zfnd.org/user/mining.html) ve [Zebra içinde Madencilik Docker](https://zebra.zfnd.org/user/mining-docker.html) sayfalarını takip eder. Anahtar adları ve varsayılanlar sürümler arasında değişir; bu nedenle birine güvenmeden önce Book'u kontrol edin.

### Ödülü alan adresi ayarlayın

Varsayılan ayarlarla bir yapılandırma dosyası (config file) oluşturun, ardından düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Bir madenci adresi gereklidir ([Book: Madenci adresi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra şeffaf bir P2PKH veya P2SH adresini, bir Sapling adresini ya da Birleşik Adresi (Unified Address) kabul eder. Birden fazla alıcısı olan Birleşik Adres için Book, Zebra'ün tek bir alıcıya ödeme yaptığını, “önce Orchard, ardından Sapling, sonra şeffaf” seçeneğini tercih ettiğini belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenir:

| Anahtar | Ne işe yarar | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madenciliğini yaptığınız her bloğun coinbase girdisine (coinbase input), Zebra'ün kendi işaretleyicisinden sonra havuz adı gibi genel bir etiket ekler ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bunun üzerinde “Zebra başlatmayı reddeder” |
| `miner_memo` | Ödül çıktısına korumalı bir memo ekler. `extra_coinbase_data`'ten farklı olarak genel değildir: Yalnızca alıcı adresin görüntüleme anahtarına (viewing key) sahip biri bunu okuyabilir ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gittiğinde çalışır. Şeffaf bir adresle “sessizce hiçbir etkisi olmaz” |

### RPC portunu açın

Madencilik yazılımı, JSON-RPC üzerinden Zebra ile iletişim kurar; dinlemesi için bir adres vermediğiniz sürece kapalı kalır ([Book: RPC bölümü](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232, Mainnet'teki standart RPC portudur. `127.0.0.1`, portu yalnızca aynı makineden erişilebilir tutar.

Zebra 2.0.0'dan bu yana bir çerez (cookie), RPC portunu zcashd'nin kullandığına benzer bir yöntemle korur. Zebra, RPC uç noktası (endpoint) başladığında çerezi yazar ve kapanırken siler. Varsayılan olarak dosya, Zebra'ün önbellek dizininde (cache directory) bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` yolundadır ve tek bir satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyayı taşır. `rpc.enable_cookie_auth = false` denetimi ve bununla birlikte RPC portunun sahip olduğu tek kimlik doğrulamasını kapatır: Porta erişebilen her şey daha sonra onu çağırabilir.

### Zebra'ü başlatın ve eşzamanlanmasına (sync) izin verin

```bash
zebrad
```

Zebra, yapılandırmayı varsayılan konumdan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` geçirin. Eşzamanlamanın tamamlanmasını bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Book: zebra'yı çalıştırma](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Tam Düğüm](/zcash-tech/zebra-full-node), donanım ve disk alanını ele alır.

### getblocktemplate ile kontrol edin

`getblocktemplate`, madencilik yazılımının iş almak için yaptığı çağrıdır; bu nedenle aynı zamanda en hızlı testtir ([Book: Kurulumu test etme](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Çerez dosyanızın içeriğini `__cookie__:PASSWORD` yerine koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, bir madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür; bunlar arasında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunur. `extra_coinbase_data` ayarlarsanız Book, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı buna yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232`'yi ve çerezdeki kullanıcı adı ile parolayı verin. Book, Zebra'ün “çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini” belirtir ([Book: Bir madencilik havuzu çalıştırma](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Book'tan iki not:

- **s-nomp yalnızca test içindir.** Book, s-nomp kurulumunu “deneysel” olarak adlandırır ve s-nomp'un “NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı bırakıldığını” belirtir. [Testnet rehberi](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html), s-nomp'un “NU5 veya daha sonraki ağ yükseltmeleri için resmî olarak güncellenmediğini” ekler ve üretim madencilerini mevcut yükseltmeleri destekleyen havuz yazılımına yönlendirir.
- **Zebra hazır bir yığınla birlikte gelir.** Zebra deposunda, bir madencilik havuzuyla ve isterseniz bir CPU madencisiyle birlikte Zebra'ü başlatan, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) içindeki bir Docker Compose kurulumu vardır. İçindeki havuz s-nomp'tur ve değiştirmediğiniz sürece Testnet üzerinde başlar; bu nedenle onu hareketli parçaları öğrenmenin bir yolu olarak değerlendirin.

### Docker yolu

Book'un en kısa yolu, adresin ve RPC portunun ortam değişkenleri (environment variables) olarak geçirildiği `zfnd/zebra` Docker imajıdır ([Book: Zebra ile Docker](https://zebra.zfnd.org/user/mining-docker.html) içinde madencilik). Aşağıdaki komut, Book'taki komutun tek bir değişiklik yapılmış hâlidir: RPC portunu yalnızca ana makinenin geri döngü adresinde yayımlar; böylece diğer makineler ona erişemez.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Bu, bir Mainnet düğümü başlatır, P2P portunu (8233) Docker ana makinesinde yayımlar ve RPC portunu (8232) yalnızca ana makinenin kendisi tarafından erişilebilir kılar. Çerezi şu komutla yazdırın:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0`'yi `ZEBRA_RPC__LISTEN_ADDR` içinde tutun.** Bu, Zebra'ün kapsayıcı içinde dinlediği adrestir. Docker, yayımlanmış bir portu kapsayıcının kendi ağ arayüzüne yönlendirir; bu nedenle kapsayıcı içinde `127.0.0.1` üzerinde dinleyen bir Zebra, ana makineden bile bağlantıyı almaz. `-p`'ün önündeki `127.0.0.1:`, portu ağdan uzak tutar.
- **Book'un komutu**, RPC portunu `-p 8232:8232` ile yayımlar; bu da onu ana makinenin tüm ağ arayüzlerinde açar.
- **Testnet üzerinde pratik yapmak için**, `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` ayarlayın, `-p 18233:18233` ve `-p 127.0.0.1:18232:18232` yayımlayın ve bir Testnet adresi verin. Bir Mainnet adresi, Zebra'ün Testnet üzerinde başlamasını engeller ve tersi de geçerlidir.

Madencilerin ödemelerini yapmak ve cüzdanı yönetmek bu bölümün dışındadır. Cüzdan tarafı için bkz. [Zallet](/zcash-tech/zallet).

## İpuçları ve En İyi Uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org hesaplayıcısı](https://minezec.org/calculator/)). Rakamlar, ZEC fiyatına, ağ karma oranına ve elektrik ücretlerine göre değişir. Bir Z15 Pro, tahminler için mevcut referans makinedir.
- **Gizlilik:** Birleşik (`u1…`) adresleri ve hesapsız havuzları tercih edin. Şeffaf ödemeleri derhal korumalı hâle getirin. Adresleri yeniden kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda/cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarları asla paylaşmayın. Varsayılan ASIC kimlik bilgilerini değiştirin.
- **Sorun giderme:** Pay yoksa güvenlik duvarını, antivirüsü veya yanlış yapılandırmayı kontrol edin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ya da Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge paneli karma oranını, havuzun bildirdiği karma oranıyla karşılaştırın. Reddedilen veya eski payları inceleyin. Kararlı bağlantıyı koruyun.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynaklar kullanın. Isının yeniden kullanımı, daha soğuk iklimlerde maliyetin bir kısmını dengeleyebilir.
- **Güncellemeler:** Zcash gelişmeye devam eder. Ağ değişiklikleri için resmî kaynakları kontrol edin.

## İlgili sayfalar

- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmalar
- [Zcash Para Politikası](/start-here/zcash-monetary-policy) — blok ödülleri ve ihraç
- [Cüzdanlar](/using-zcash/wallets) — ödemeler için bir cüzdan seçin
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizlilik odaklı madencilik saha rehberi (ev, barındırılan, kiralık, hesapsız havuzlar)
