<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC’inizi (veya hobi amaçlı GPU’nuzu) bir havuza yönlendirin, işi diğer madencilerle paylaşın ve tek başınıza bir blok bulmak için yıllarca beklemek yerine düzenli ZEC ödemeler alın.

> **Daha fazla bilgi**  
> Evde madenciliği (240 V güç ve ısıyı yeniden kullanma dahil), hesap gerektirmeyen / KYC’siz havuzları, korumalı ödemeleri, barındırılan madenciliği ve hashrate kiralamayı kapsayan, gizlilik odaklı tamamlayıcı bir saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Kısaca

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtı (proof of work) kullanır. Ağda ASIC’ler baskındır; bu nedenle GPU’lar çoğunlukla hobi amaçlı kullanım ve test içindir.
* Tek başına madencilik yapan küçük kurulumların blok bulması nadirdir. Bir havuz, hashrate’i birleştirir ve bulduğu her bloktan size pay öder.
* Üç şeye ihtiyacınız var: ödemeler için bir Zcash cüzdan adresi, madencilik donanımı ve madencilik yazılımı (ya da ASIC’in yerleşik gösterge paneli).
* Havuz destekliyorsa, korumalı ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri en kısa sürede korumalı hale getirin.
* Havuzlar ücret (%0–3 yaygın aralıktır), ödeme yöntemi (PPLNS, PPS+, TIDES vb.), asgari ödeme tutarı, korumalı ödeme desteği ve sunucu konumu bakımından farklılık gösterir.
* Önce kârlılığı kontrol edin: Elektrik fiyatı, donanım maliyeti ve ZEC fiyatı madenciliğin kârlı olup olmadığını belirler.
* İleri düzey seçenek: Kendi Zebra düğümünüzü çalıştırın ve onun `getblocktemplate` RPC’sine karşı madencilik yapın.

## Temel Açıklama

Madencilik, yeni Zcash bloklarının üretilme yöntemidir. Madenciler bir Equihash bulmacasını çözmek için yarışır; geçerli ilk çözüm bir sonraki bloğu ekler ve blok ödülünü kazandırır. Katkıda bulunduğunuz hashrate ne kadar yüksekse kazanma sıklığınız da o kadar artar; ancak bugünkü ağda tek bir ev tipi madencilik düzeneğinin kendi başına kazanması neredeyse imkânsızdır.

Madencilik havuzları bu sorunu çözer. Havuz, her madenciye pay adı verilen daha küçük iş parçaları verir. Kabul edilen her pay, hashrate katkısında bulunduğunuzu kanıtlar. Havuzdaki herhangi biri bir blok bulduğunda ödül paylara göre bölüştürülür ve bakiyeniz havuzun asgari tutarını geçtiğinde ödeme otomatik olarak yapılır.

Aşağıdaki adımlarda ele alınan kurulum beş bölümden oluşur:

1. Ödemeleri almak için bir cüzdan adresi.
2. Donanım: Öncelikle bir Equihash ASIC (GPU’lar yalnızca hobi/test amaçlıdır).
3. Bir havuz (hesap gerektiren veya gerektirmeyen seçenekler bulunur).
4. Kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` kullanılarak havuzun stratum sunucusuna yönlendirilen madencilik yazılımı.
5. İzleme: Kabul edilen paylar, hashrate, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilikte Equihash iş kanıtı algoritmasını kullanan, gizlilik odaklı bir kripto para birimidir. Zcash madenciliği; ZEC ödülleri karşılığında karmaşık matematik problemlerini çözmek, işlemleri doğrulamak ve ağı güvenceye almak için hesaplama gücü kullanmayı içerir. Ağın zorluk seviyesi yüksek olduğundan, çoğu kullanıcıya tek başına madencilik önerilmez. Hash gücünüzü başkalarınınkiyle birleştirerek düzenli ödüller kazanmanın en iyi yolu bir madencilik havuzuna katılmaktır.

Bu rehber, kişisel donanım kullanarak Zcash madenciliğine odaklanır. ASIC’ler GPU’lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatı sonucu değiştirdiğinden kârlılığı [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, ZIP 218’i etkinleştirdi. Bu yükseltme, hedef blok süresini 75 saniyeden 25 saniyeye indirir (günde 3.456 blok) ve blok sübvansiyonunu 0.52083333 ZEC olarak belirler. Her sübvansiyonun %80’i madenciye (~0.4167 ZEC), %12’si coin sahiplerinin kontrolündeki bir fona, %8’i ise Zcash Community Grants gider. Bloklar üç kat daha sık geldiğinden günlük ihracın toplamı NU7 öncesiyle kabaca aynı kalır. Yarılanma aralığı 5.040.000 bloktur. Tam takvim için [Zcash Para Politikasına](/zcash-tech/zcash-monetary-policy) bakın.

Bir madenci için bunun anlamı, blokların ve havuz paylarının daha sık, ancak daha düşük ödüllerle gelmesidir. Günlük ödülden beklenen payınız yine de tüm ağın hashrate’iyle karşılaştırıldığında sizin hashrate’inize bağlıdır.

## Gereksinimler

### Donanım

**ASIC madenciliği (önerilen):**

- Equihash uyumlu ASIC’ler; örneğin Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) veya daha eski Z15 serisi cihazlar.
- Güncel, tam boyutlu Equihash ASIC’ler genellikle özel bir 200–240 V devre gerektirir (kurutucu priziyle benzer). Sürekli yükü ve uygun elektrik tesisatını planlayın.
- Bu makineler gürültülüdür (~75 dB) ve önemli miktarda ısı üretir. Garaj, atölye veya dış mekân gibi özel alanlar için uygundur. Soğuk aylarda ısı, mekânı ısıtmak için yeniden kullanılabilir.
- Güvenilir satıcılardan alın. Daha küçük ve daha düşük güçlü ev tipi cihazlar geliştirilmektedir; satın almadan önce teknik özellikleri doğrulayın.

**GPU madenciliği (yalnızca hobi/test amaçlı):**

- En az 4 GB VRAM belleğe sahip NVIDIA veya AMD GPU’lar (ör. RTX 3060 veya benzeri).
- ASIC’lere göre çok daha az verimlidir. Çok GPU’lu düzenekler makul hashrate’lere ulaşabilir, ancak kârlılık bakımından rekabetçi değildir.
- Uygun bir anakart, yeterli güç kaynağı ve iyi soğutma gerekir.

**Genel:** Kurulum/izleme için kararlı internet ve bir bilgisayar gerekir. Ağda ASIC’ler baskındır.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (kararlılık için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC’ler için: Üreticinin yerleşik aygıt yazılımını/gösterge panelini kullanın (ör. Bitmain web arayüzü).
  - GPU’lar için: lolMiner (AMD/NVIDIA desteği vardır), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödemeleri almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (Mobil/Masaüstü), Zkool (mobil/masaüstü).
  - Havuz destekliyorsa korumalı ödemeler için birleşik adresi (`u1…`) tercih edin.
  - Şeffaf (`t1…`) adresler daha basittir, ancak daha az gizlilik sağlar; fonları en kısa sürede korumalı hale getirin.
  - [wallets](/using-zcash/wallets) adresinden indirin. Kurtarma ifadenizi güvenli bir şekilde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatlice hesaplayın. Bir Z15 Pro sürekli olarak ~2.8 kW güç çeker.
- **Antivirüs:** Kurulum sırasında devre dışı bırakın; antivirüs madencileri tehdit olarak işaretleyebilir.
- **Gizlilik notları:** Yeni çıkarılan coinlerin zincir üstünde satın alma geçmişi yoktur. Donanım satın alma kayıtları, elektrik faturaları ve havuza görünen IP adresi gibi zincir dışı izler yine de bulunabilir. Uygun olduğunda hesap gerektirmeyen havuzları ve korumalı ödemeleri tercih edin.

## Madencilik Havuzuna Katılma Adım Adım Rehberi

### 1. Adım: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesindeki [wallets](/using-zcash/wallets) adresinden bir cüzdan indirip yükleyin.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli bir şekilde yedekleyin.
3. Bir alım adresi oluşturun. Havuz destekliyorsa korumalı ödemeler için birleşik (`u1…`) adresi tercih edin. Adresi not edin.
4. Şeffaf bir adres (`t1…`) kullanıyorsanız, bunu yalnızca madencilik için kullanın ve fonları en kısa sürede korumalı hale getirin.

### 2. Adım: Donanımınızı Hazırlayın

**ASIC’ler için:**

1. ASIC’i uygun bir 200–240 V elektrik devresine ve Ethernet’e bağlayın.
2. Bir ağ tarayıcısı veya üreticinin aracıyla IP adresini bulun.
3. Web gösterge paneline erişin (varsayılan giriş bilgileri genellikle root/root olur; bunları değiştirin).

**GPU’lar için (yalnızca hobi amaçlı):**

1. GPU’ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyiminiz varsa hız aşırtma yapın (kararlılık için MSI Afterburner kullanın; verimlilik için çekirdek saat hızını +100-200, belleği -500 hedefleyin).

> **Uyarı:** Uygun havalandırma sağlayın. Madencilik çok fazla ısı üretir. Test etmek için küçük başlayın.

### 3. Adım: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları işi dağıtır ve ödülleri katkıda bulunduğunuz hashrate’e göre paylaşır. Ücretlere (%0–3 yaygın aralıktır), ödeme yöntemine, asgari ödeme tutarına, korumalı/birleşik destek sunulmasına, sunucu konumuna (düşük gecikme için), güvenilirliğe ve hesap ya da KYC gerekip gerekmediğine göre seçim yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, asgari ödeme tutarları ve kurallar değişebilir; her havuzun sitesinde doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (solo seçeneği mevcuttur), kayıt gerekmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı, birden fazla coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, küresel sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC’lere uygun.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından işletilen profesyonel bir Zcash madencilik havuzu. PPLNS ödemeleri kullanır; şeffaf ödül takibi ve kurumsal düzeyde destek sunar. Kurumsal ve büyük ölçekli ASIC madencileri için daha uygundur; hesap doğrulaması gerekir.
- **Luxor**: FPPS seçenekleri bulunan, köklü bir havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerine kurulmuş, herkese açık testnet üzerinde çalışan bir Zcash havuzudur. Henüz gerçek ZEC ödemeleri yapılmadığından, burayı kazanç kaynağı olarak değil, kurulumunuzu test etmenin bir yolu olarak değerlendirin. Ayrıntılar için aşağıdaki özel bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve daha küçük, hesap gerektirmeyen seçenekler.

Hesap gerektirmeyen / KYC’siz havuzları (korumalı coinbase veya `u1` ödemeleri sunan seçenekler dahil) önce listeleyen, gizlilik odaklı bir dizin için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Uygun olduğunda merkeziyetsizliği desteklemek için daha küçük havuzları tercih edin. Güncel stratum uç noktalarını, ücretleri ve ödeme kurallarını her zaman havuzun kendi sitesinde doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesap gerektirmeyen havuzlarda stratum adresini not edin).
2. Gerekliyse hesap oluşturun; değilse doğrudan cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgeniz için havuzun stratum sunucusunu ve portunu not edin.

### 4. Adım: Madencilik Yazılımını Yükleyin ve Yapılandırın

**ASIC’ler için (örnek: Bitmain Antminer):**

1. Web gösterge paneline giriş yapın.
2. Miner Configuration bölümüne gidin.
3. Havuz bilgilerini ekleyin:
   - URL: `stratum+tcp://zec.2miners.com:1010` (veya havuzun önerdiği uç nokta)
   - Kullanıcı adı: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Şifre: `x` (veya havuzun belirttiği şekilde)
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

**Test:** 10–15 dakika çalıştırın; konsoldan kabul edilen payları ve hashrate’i kontrol edin.

### 5. Adım: Madenciliği Başlatın ve İzleyin

1. Madenciyi başlatın: Havuzla bağlantı kurup pay göndermeye başlar.
2. Şunlar aracılığıyla izleyin:
   - Havuz gösterge paneli (hesap gerektirmeyen havuzlarda cüzdan adresinizle arayın): hashrate, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: hatalar ve sıcaklık (üretici sınırları içinde tutun).
   - Araçlar: Uzak madencilik düzeneği yönetimi için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Çoğu havuz, asgari tutara (ör. 0.05 ZEC) ulaştığınızda otomatik olarak ödeme yapar. Havuzun kurallarını kontrol edin.

### Foundry Zcash Havuzunu İzleme

Foundry Zcash Havuzu kullanıcıları için:

- Madenci performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin çalışanlar
  - Bildirilen hashrate
  - Kabul edilen paylar
  - Tahmini ödüller
  - Ödeme durumu

Foundry, PPLNS ödül modeli kullandığından madencilik ödülleri yalnızca anlık hashrate’e değil, havuzun ödül dönemi boyunca katkıda bulunulan paylara bağlıdır.

Önerilen izleme yöntemleri:

- ASIC gösterge panelindeki hashrate’i Foundry tarafından bildirilen hashrate ile karşılaştırın.
- Reddedilen veya zaman aşımına uğrayan payları ve bağlantı kararsızlığını araştırın.
- Kesinti gönderilen payları ve olası ödülleri azalttığından ağ bağlantısını kararlı tutun.

## Hashrate Elde Etmenin Diğer Yolları

- **Barındırılan madencilik:** Makine size aittir; bir tesis güç, soğutma ve çoğu zaman onarımla ilgilenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırılan madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hashrate kiralama:** Bir pazaryerinden Equihash hashrate kiralayın ve bunu bir havuza yönlendirin. Donanımı barındırmanız gerekmez; ancak maliyetler kazancı aşabilir ve fiyatlar değişebilir. [minezec.org hashrate kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Testnet Havuzu ve Aktarım Ağı

Sovright (sovright.com), Stratum V2 madencilik havuzu ile ayrı bir blok aktarım ağı işletir. Farklı işler yaptıklarından aşağıda ayrı ayrı ele alınmışlardır.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu ana ağda değil, herkese açık bir Zcash testnetinde (NU6, Stratum V2) çalışır. Testnet gerçek ZEC ödemeleri yapmaz. Kazanç elde etmek için değil, madenci yapılandırmanızı test etmek için kullanın.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencisini havuza yönlendirin; paylarınız canlı gösterge panelinde görünür.
- Sovright ayrıca havuzun işlerini doğrudan almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 vekil sunucusu yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencinizi doğrudan havuz yerine vekil sunucuya yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1` gibi bir çalışan adı kullanın.

- Sovright şeffaflık sayfasında, bazı havuzların korumalı işlemleri filtrelemesinin aksine, bunların dahil edilmesi için “hepsini dahil et” politikası belirtildiği yazıyor. Politikanın bağımsız olarak kontrol edilebilmesi için her bloğa imzalı bir tasdik eklenir.
- Örnek gösterge panelindeki veriler yerine kendi çalışanlarınızı izlemek için mining.sovright.com’da bir hesap oluşturun (Google veya e-posta ile giriş yapın).

### Aktarım Ağı (relay.sovright.com)

Sovright, Zcash ana ağında ayrıca herkese açık bir blok aktarım ağı işletir. Bir havuz blok bulduğunda, bloğun ağın geri kalanına ne kadar hızlı ulaştığı bloğun ne sıklıkla yetim kaldığını belirler. Yetim kalan blok, yayılım yarışını kaybeder ve ödülü kaybolur. Aktarım ağı, ileri hata düzeltmeli kompakt blok aktarımı kullanarak blokları dört bölgeye iletir.

Herkese açık gösterge paneli bu etkiyi canlı gösterir: Aktarım ağına bağlı bölgelerde yeni bloklar, düz eşler arası dedikodu aktarımının yarısından çok daha kısa sürede görülür ve panel ağın canlı yetim blok oranını izler.

Bu altyapı tek tek madenciler için değil, havuz operatörleri içindir. Sovright açık kaynaklı mining-infra deposunda, bulunan blokları yerel P2P’den daha hızlı şekilde ağa dağıtmak için kullanılan bir submitblock aktarım ağ geçidi belgelenmiştir. Bağlanmak, aktarım eşlerinin adreslerini ve bir kimlik doğrulama anahtarını almak için doğrudan Sovright ile iletişime geçin (support@sovright.com).

## Kendi Zebra düğümünüze karşı madencilik

Yukarıdaki her şey, madencinizi başka birinin havuzuna yönlendiriyor. Diğer yol, kendi düğümünüzü çalıştırıp madencilik yazılımınızın iş istemesini sağlamaktır. zcashd 18 Temmuz 2026'da durduğundan beri bunun anlamı, bu bölümün ele aldığı düğüm olan [Zebra](/zcash-tech/zebra-full-node)'dır.

Zebra'ın görevi küçük ve belirgindir: blok şablonları oluşturur ve çözülen blokları RPC arayüzü üzerinden kabul eder. Hash hesaplamasını madencilik yazılımı yapar; ödülleri birden fazla madenci arasında paylaştırmak ise havuz yazılımının işidir. Tek başınıza madencilik yaparken bir blok bulup bulamayacağınız, ağın hash oranındaki payınıza bağlıdır; bu bölüm bunu tahmin etmeye çalışmaz. Bu nedenle bu sayfanın girişinde çoğu kullanıcıya tek başına madencilik önerilmez.

Adımlar, 8 Ekim 2026 itibarıyla geçerli olan iki Zebra Book sayfasını izler: [Zcash ile Zebra](https://zebra.zfnd.org/user/mining.html) kullanarak Madencilik ve [Zebra ile Madencilik, Docker](https://zebra.zfnd.org/user/mining-docker.html) içinde. Anahtar adları ve varsayılanlar sürümler arasında değişebilir; bu nedenle herhangi birine güvenmeden önce Book'u kontrol edin.

### Ödülün gönderileceği adresi ayarlayın

Varsayılan ayarları içeren bir yapılandırma dosyası oluşturun, ardından dosyayı düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Madenci adresi gereklidir ([Book: Madenci adresi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra şeffaf bir P2PKH veya P2SH adresini, bir Sapling adresini ya da Birleşik Adresi kabul eder. Birden fazla alıcısı olan Birleşik Adres için Book, Zebra'ın tek bir alıcıya ödeme yaptığını, “”önce Orchard, sonra Sapling, ardından şeffaf alıcıyı tercih ettiğini”” belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenebilir:

| Anahtar | Ne işe yarar | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madenciliğini yaptığınız her bloğun coinbase girdisine, Zebra'ın kendi işaretleyicisinden sonra, havuz adı gibi herkese açık bir etiket ekler ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bu sınır aşılırsa “”Zebra başlatmayı reddeder”” |
| `miner_memo` | Ödül çıktısına korumalı bir memo ekler. `extra_coinbase_data`'dan farklı olarak herkese açık değildir: Yalnızca alıcı adresin görüntüleme anahtarına sahip biri okuyabilir ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gönderildiğinde çalışır. Şeffaf bir adresle kullanıldığında “”sessizce etkisiz kalır”” |

### RPC bağlantı noktasını açın

Madencilik yazılımı Zebra ile JSON-RPC üzerinden iletişim kurar. Dinleme için bir adres belirtmediğiniz sürece bu bağlantı kapalı kalır ([Book: RPC bölümü](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232, Mainnet'teki standart RPC bağlantı noktasıdır. `127.0.0.1`, bağlantı noktasına yalnızca aynı makineden erişilebilmesini sağlar.

Zebra 2.0.0'dan beri RPC bağlantı noktası, zcashd'ın kullandığına benzer bir yöntemle çerez tarafından korunur. RPC uç noktası başladığında Zebra çerezi yazar, kapanırken de siler. Varsayılan olarak dosya, Zebra'ın önbellek dizininde bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` konumundadır ve tek bir satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyanın konumunu değiştirir. `rpc.enable_cookie_auth = false` denetimi ve bununla birlikte RPC bağlantı noktasındaki tek kimlik doğrulama yöntemini kapatır: Böylece bağlantı noktasına erişebilen herkes çağrı yapabilir.

### Zebra'ı başlatın ve eşitlenmesini bekleyin

```bash
zebrad
```

Zebra yapılandırmayı varsayılan konumundan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` seçeneğini iletin. Eşitlemenin tamamlanmasını bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Book: Zebra'yı çalıştırma](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Tam Düğüm](/zcash-tech/zebra-full-node), donanım ve disk alanı gereksinimlerini ele alır.

### getblocktemplate ile kontrol edin

`getblocktemplate`, madencilik yazılımının iş almak için yaptığı çağrıdır; bu nedenle en hızlı sınama yöntemidir ([Book: Kurulumu sınama](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Çerez dosyanızın içeriğini `__cookie__:PASSWORD` yerine koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür. Bunlar arasında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunur. `extra_coinbase_data` ayarını yaptıysanız Book, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı buna yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232`'ı ve çerezdeki kullanıcı adıyla parolayı verin. Book, Zebra'ın “”çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini”” belirtir ([Book: Madencilik havuzu çalıştırma](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Book'taki şu iki notu göz önünde bulundurun:

- **s-nomp yalnızca sınama içindir.** Book, s-nomp kurulumunu “”deneysel”” olarak nitelendirir ve s-nomp'un “”NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı olduğunu”” belirtir. [Testnet rehberi](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) ayrıca s-nomp'un “”NU5 veya sonraki ağ yükseltmeleri için resmî olarak güncellenmediğini”” söyler ve üretim ortamındaki madencileri güncel yükseltmeleri destekleyen havuz yazılımlarına yönlendirir.
- **Zebra kullanıma hazır bir teknoloji yığını sunar.** Zebra deposunda, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) içinde bir Docker Compose kurulumu bulunur. Bu kurulum, Zebra'ı bir madencilik havuzuyla ve isterseniz bir CPU madencisiyle birlikte başlatır. İçindeki havuz s-nomp'tur ve değiştirmezseniz Testnet'te başlar; bu nedenle bunu bileşenlerin nasıl çalıştığını öğrenmek için kullanın.

### Docker yolu

Book'taki en kısa yol, adresin ve RPC bağlantı noktasının ortam değişkenleri olarak iletildiği `zfnd/zebra` Docker imajıdır ([Book: Zebra ile Madencilik, Docker](https://zebra.zfnd.org/user/mining-docker.html) içinde). Aşağıdaki komut, Book'taki komutta bir değişiklik yapılmış hâlidir: RPC bağlantı noktasını yalnızca ana makinenin loopback adresinde yayımlar; böylece diğer makineler bu bağlantı noktasına erişemez.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Bu komut bir Mainnet düğümü başlatır, P2P bağlantı noktasını (8233) Docker ana makinesinde yayımlar ve RPC bağlantı noktasına (8232) yalnızca ana makinenin kendisinden erişilmesini sağlar. Çerezi şu komutla yazdırın:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`ZEBRA_RPC__LISTEN_ADDR` içinde `0.0.0.0` değerini koruyun.** Bu, Zebra'ın konteyner içinde dinlediği adrestir. Docker, yayımlanan bağlantı noktasını konteynerin kendi ağ arayüzüne yönlendirir. Bu nedenle konteyner içinde `127.0.0.1` üzerinde dinleyen bir Zebra, ana makineden gelse bile bağlantıyı almaz. Bağlantı noktasını ağdan koruyan, `-p` önündeki `127.0.0.1:` değeridir.
- **Book'taki komut**, RPC bağlantı noktasını `-p 8232:8232` ile yayımlar; bu da bağlantı noktasını ana makinenin tüm ağ arayüzlerinde açar.
- **Testnet'te deneme yapmak için**, `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` ayarını yapın, `-p 18233:18233` ile `-p 127.0.0.1:18232:18232` değerlerini yayımlayın ve bir Testnet adresi girin. Mainnet adresi Zebra'ın Testnet'te başlamasını engeller; Testnet adresi de Mainnet'te başlamasını engeller.

Madencilere ödeme yapmak ve cüzdanı yönetmek bu bölümün kapsamı dışındadır. Cüzdan tarafı için [Zallet](/zcash-tech/zallet) sayfasına bakın.

## İpuçları ve En İyi Uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org hesaplayıcısı](https://minezec.org/calculator/)). Rakamlar ZEC fiyatına, ağın hash oranına ve elektrik tarifelerine göre değişir. Tahminlerde Z15 Pro güncel referans makinedir.
- **Gizlilik:** Birleşik (`u1…`) adresleri ve hesap gerektirmeyen havuzları tercih edin. Şeffaf adreslere yapılan ödemeleri hemen korumalı adreslere aktarın. Adresleri yeniden kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda ve cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarlarınızı asla paylaşmayın. ASIC'lerin varsayılan kimlik bilgilerini değiştirin.
- **Sorun giderme:** Hisse görünmüyorsa güvenlik duvarını, antivirüsü veya yanlış yapılandırmayı kontrol edin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ya da Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge panelindeki hash oranını havuzun bildirdiği oranla karşılaştırın. Reddedilen veya eskiyen hisseleri inceleyin. Bağlantının kararlı olmasını sağlayın.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynakları kullanın. Soğuk iklimlerde atık ısıyı yeniden kullanmak maliyetin bir kısmını karşılayabilir.
- **Güncellemeler:** Zcash gelişmeye devam ediyor. Ağ değişiklikleri için resmî kaynakları kontrol edin.

## İlgili sayfalar

- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmaları
- [Zcash Parasal Politika](/zcash-tech/zcash-monetary-policy) — blok ödülleri ve ihracı
- [Cüzdanlar](/using-zcash/wallets) — ödemeler için bir cüzdan seçin
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizliliğe odaklanan madencilik rehberi (evde, barındırılan, kiralık, hesap gerektirmeyen havuzlar)
