<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Madencilik Rehberi: Kişisel Donanımla Bir Madencilik Havuzuna Katılma

Equihash ASIC cihazınızı (veya hobi amaçlı GPU'nuzu) bir havuza yönlendirin, işi diğer madencilerle paylaşın ve tek başınıza bir blok (block) bulmak için yıllarca beklemek yerine düzenli ZEC ödemeleri alın.

> **Ek okuma**  
> Evde madencilik (240 V elektrik ve ısının yeniden kullanımı dahil), hesap gerektirmeyen / KYC'siz havuzlar, korumalı ödemeler, barındırmalı madencilik ve hash gücü kiralama konularını kapsayan, gizlilik odaklı tamamlayıcı bir saha rehberi için [minezec.org](https://minezec.org/) adresine bakın. Bu, bağımsız bir topluluk kaynağıdır.

## Özet

* Zcash, [Equihash](/zcash-tech/equihash) iş kanıtı (proof of work) kullanır. Ağa ASIC'ler hakimdir; bu nedenle GPU'lar çoğunlukla hobi ve test amaçlı kullanılır.
* Küçük sistemlerle tek başına madencilik yaparken blok bulmak nadirdir. Bir havuz (pool) hash gücünü birleştirir ve bulduğu her bloktan size bir pay öder.
* Üç şeye ihtiyacınız vardır: ödemeler için bir Zcash cüzdan (wallet) adresi, madencilik donanımı ve madencilik yazılımı (veya ASIC'in yerleşik gösterge paneli).
* Havuzun desteklediği durumlarda korumalı (shielded) ödemeler için birleşik (`u1…`) adresleri tercih edin. Şeffaf ödemeleri gecikmeden korumalı hale getirin.
* Havuzlar ücret (genellikle %0–3), ödeme yöntemi (PPLNS, PPS+, TIDES vb.), minimum ödeme, korumalı ödeme desteği ve sunucu konumu bakımından farklılık gösterir.
* Önce kârlılığı kontrol edin: Elektrik fiyatı, donanım maliyeti ve ZEC fiyatı, madenciliğin kârlı olup olmayacağını belirler.
* İleri düzey seçenek: Kendi Zebra veya [Zakura](/zcash-tech/zakura-node) düğümünüzü çalıştırın ve onun `getblocktemplate` RPC'sini kullanarak madencilik yapın.

## Temel Açıklama

Madencilik (mining), yeni Zcash bloklarının oluşturulmasını sağlar. Madenciler bir Equihash bulmacasını çözmek için yarışır; ilk geçerli çözüm bir sonraki bloğu ekler ve blok ödülünü kazanır. Ne kadar fazla hash gücü (hashrate) sağlarsanız o kadar sık kazanırsınız, ancak günümüz ağında tek bir ev sistemi tek başına neredeyse hiç kazanamaz.

Bir madencilik havuzu bunu çözer. Havuz her madenciye pay (share) adı verilen daha küçük iş parçaları verir. Kabul edilen her pay, hash gücü sağladığınızı kanıtlar. Havuzdaki herhangi biri bir blok bulduğunda ödül paylara göre bölüştürülür ve bakiyeniz havuzun minimum ödeme eşiğini geçtiğinde ödemeniz otomatik olarak yapılır.

Kurulum, aşağıda adım adım açıklanan beş bölümden oluşur:

1. Ödemeleri almak için bir cüzdan adresi.
2. Donanım: Öncelikle bir Equihash ASIC (GPU'lar yalnızca hobi/test amaçlıdır).
3. Bir havuz (hesap gerektiren veya gerektirmeyen seçenekler vardır).
4. Kullanıcı adı olarak `YOUR_ADDRESS.WORKER_NAME` kullanan ve havuzun stratum sunucusuna yönlendirilmiş madencilik yazılımı.
5. İzleme: Kabul edilen paylar, hash gücü, sıcaklık ve ödenmemiş bakiye.

## Giriş

Zcash (ZEC), madencilik için Equihash iş kanıtı algoritmasını kullanan, gizlilik odaklı bir kripto para birimidir. Zcash madenciliği; ZEC ödülleri karşılığında karmaşık matematiksel problemleri çözmek, işlemleri (transactions) doğrulamak ve ağı güvenceye almak için işlem gücü kullanılmasını içerir. Ağın yüksek zorluk seviyesi nedeniyle çoğu kullanıcıya tek başına madencilik önerilmez. Bir madencilik havuzuna katılmak, hash gücünüzü başkalarıyla birleştirerek düzenli ödüller kazanmanın en iyi yoludur.

Bu rehber, kişisel donanım kullanarak Zcash madenciliği yapmaya odaklanır. ASIC'ler GPU'lardan çok daha verimlidir. Elektrik maliyetleri, donanım fiyatları ve ZEC fiyatı sonucu değiştirdiğinden, kârlılığı [WhatToMine](https://whattomine.com/) gibi bir araçla veya [minezec.org hesaplayıcısıyla](https://minezec.org/calculator/) kontrol edin. Madencilik herkes için kârlı olmayabilir; yerel düzenlemeleri ve enerji tarifelerini araştırın.

### Blok süresi ve ödüller

NU7, hedef blok süresini 75 saniyeden 25 saniyeye (günde 3.456 blok) düşüren ve blok sübvansiyonunu 0,52083333 ZEC olarak belirleyen ZIP 218'i etkinleştirdi. Her sübvansiyonun %80'i madenciye (~0,4167 ZEC), %12'si coin sahipleri tarafından kontrol edilen bir fona ve %8'i Zcash Community Grants kuruluşuna gider. Bloklar üç kat daha sık üretildiği için günlük ihraç miktarı NU7 öncesiyle yaklaşık olarak aynı kalır. Yarılanma (halving) aralığı 5.040.000 bloktur. Tam takvim için [Zcash Para Politikası](/start-here/zcash-monetary-policy) sayfasına bakın.

Bir madenci için bu, blokların ve havuz paylarının daha sık geldiği, ancak her birinin ödülünün daha küçük olduğu anlamına gelir. Günlük ödülden beklediğiniz pay yine hash gücünüzün tüm ağa oranına bağlıdır.

## Gereksinimler

### Donanım

**ASIC Madenciliği (önerilir):**

- Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) veya daha eski Z15 serisi cihazlar gibi Equihash uyumlu ASIC'ler.
- Güncel tam boyutlu Equihash ASIC'ler genellikle kendilerine ayrılmış bir 200–240 V devre gerektirir (çamaşır kurutma makinesi prizine benzer). Sürekli yükü ve uygun elektrik tesisatını planlayın.
- Bu makineler gürültülüdür (~75 dB) ve önemli miktarda ısı üretir. Garaj, atölye veya açık hava gibi özel alanlar için uygundur. Soğuk aylarda ısı, ortamı ısıtmak için yeniden kullanılabilir.
- Güvenilir kaynaklardan satın alın. Evde kullanıma yönelik daha küçük ve düşük güçlü yeni cihazlar geliştirilmektedir; satın almadan önce teknik özelliklerini doğrulayın.

**GPU Madenciliği (yalnızca hobi / test):**

- En az 4 GB VRAM içeren NVIDIA veya AMD GPU'lar (ör. RTX 3060 veya benzeri).
- ASIC'lerden çok daha az verimlidir. Birden fazla GPU'lu sistemler mütevazı hash güçlerine ulaşabilir, ancak kârlılık açısından rekabetçi değildir.
- Uygun bir anakart, yeterli güç kaynağı ve iyi bir soğutma gerektirir.

**Genel:** Kararlı internet bağlantısı ve kurulum/izleme için bir bilgisayar. Ağa ASIC'ler hakimdir.

### Yazılım

- **İşletim Sistemi:** Windows 10/11 veya Linux (kararlılık için Ubuntu önerilir).
- **Madencilik Yazılımı:**
  - ASIC'ler için: Üreticinin yerleşik aygıt yazılımını/gösterge panelini kullanın (ör. Bitmain web arayüzü).
  - GPU'lar için: lolMiner (AMD/NVIDIA destekler), GMiner veya miniZ (NVIDIA odaklı). Resmî GitHub depolarından indirin (ör. github.com/Lolliedieb/lolMiner-releases).
- **Cüzdan:** Ödemeleri almak için bir Zcash cüzdanı. Önerilenler:
  - Korumalı / birleşik: ZODL Wallet, Zingo (Mobil/Masaüstü), Zkool (mobil/masaüstü).
  - Havuzun desteklediği durumlarda korumalı ödemeler için birleşik adresi (`u1…`) tercih edin.
  - Şeffaf (transparent) (`t1…`) adresler daha basittir ancak daha az gizlilik sağlar; fonları gecikmeden korumalı hale getirin.
  - [cüzdanlar](/using-zcash/wallets) sayfasından indirin. Kurtarma ifadenizi (seed phrase) güvenli bir şekilde yedekleyin.

### Diğer

- **Elektrik:** Maliyetleri dikkatle hesaplayın. Bir Z15 Pro sürekli olarak ~2,8 kW güç çeker.
- **Antivirüs:** Madencilik yazılımlarını tehdit olarak işaretleyebileceğinden kurulum sırasında devre dışı bırakın.
- **Gizlilik notları:** Yeni çıkarılmış coin'lerin zincir üstünde (on-chain) satın alma geçmişi yoktur. Zincir dışı işaretler (donanım satın alma kayıtları, elektrik faturaları, havuza bağlanırken kullanılan IP adresi) yine de mevcut olabilir. Mümkün olduğunda hesap gerektirmeyen havuzları ve korumalı ödemeleri tercih edin.

## Bir Madencilik Havuzuna Katılmak İçin Adım Adım Rehber

### Adım 1: Zcash Cüzdanınızı Kurun

1. Resmî Zcash web sitesindeki [cüzdanlar](/using-zcash/wallets) sayfasından bir cüzdan indirip kurun.
2. Yeni bir cüzdan oluşturun ve kurtarma ifadenizi güvenli bir şekilde yedekleyin.
3. Bir alım adresi oluşturun. Havuz destekliyorsa korumalı ödemeler için birleşik (`u1…`) adresi tercih edin. Adresi bir yere kaydedin.
4. Şeffaf bir adres (`t1…`) kullanıyorsanız bunu yalnızca madencilik için kullanın ve fonları gecikmeden korumalı hale getirin.

### Adım 2: Donanımınızı Hazırlayın

**ASIC'ler için:**

1. ASIC'i uygun bir 200–240 V güç devresine ve Ethernet'e bağlayın.
2. Bir ağ tarayıcısı veya üreticinin aracını kullanarak IP adresini bulun.
3. Web gösterge paneline erişin (varsayılan kimlik bilgileri genellikle root/root şeklindedir; bunları değiştirin).

**GPU'lar için (yalnızca hobi):**

1. GPU'ları bilgisayarınıza takın ve sürücüleri güncelleyin (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Deneyimliyseniz hız aşırtma yapın (kararlılık için MSI Afterburner kullanın; verimlilik için çekirdek saat hızında +100-200, bellekte -500 hedefleyin).

> **Uyarı:** Uygun havalandırma sağlayın. Madencilik önemli miktarda ısı üretir. Test etmek için küçük ölçekte başlayın.

### Adım 3: Bir Madencilik Havuzu Seçin ve Katılın

Madencilik havuzları işi dağıtır ve sağladığınız hash gücüne göre ödülleri paylaştırır. Seçiminizi ücretlere (genellikle %0–3), ödeme yöntemine, minimum ödemeye, korumalı/birleşik adres desteğine, sunucu konumuna (düşük gecikme), güvenilirliğe ve hesap veya KYC gerekip gerekmediğine göre yapın.

**Topluluğun kullandığı havuzlar.** Ücretler, minimum ödeme tutarları ve kurallar değişir; bunları her havuzun sitesinde doğrulayın:

- **2Miners** (zec.2miners.com): ~%1 ücret, PPLNS (tek başına madencilik seçeneği mevcut), kayıt gerektirmez.
- **F2Pool** (zec.f2pool.com): PPS+ tarzı, birden fazla coin desteği.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS seçenekleri, küresel sunucular.
- **AntPool** (zec.antpool.com): Bitmain ile ilişkili, ASIC dostu.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital tarafından sunulan profesyonel Zcash madencilik havuzu. PPLNS ödemelerini kullanır, şeffaf ödül takibi ve kurumsal düzeyde destek sunar. En çok kurumsal ve büyük ölçekli ASIC madencileri için uygundur; hesap doğrulaması gerektirir.
- **Luxor**: FPPS seçenekleri sunan köklü bir havuz.
- **Sovright** (mining.sovright.com): Stratum V2 üzerine kurulmuş, herkese açık bir test ağı olarak işletilen Zcash havuzu. Henüz gerçek ZEC ödemesi yapmadığından bunu bir kazanç kaynağı yerine kurulumunuzu test etme yöntemi olarak değerlendirin. Ayrıntılar için aşağıdaki ilgili bölüme bakın.
- Diğerleri: Kryptex Pool, Sluicey ve hesap gerektirmeyen daha küçük seçenekler.

Hesap gerektirmeyen / KYC'siz havuzları (korumalı coinbase veya `u1` ödemeleri sunan seçenekler dahil) önce listeleyen, gizlilik odaklı bir dizin için [minezec.org/pools](https://minezec.org/pools/) adresine bakın. Merkeziyetsizliği desteklemek için mümkün olduğunda daha küçük havuzları tercih edin. Güncel stratum uç noktalarını, ücretleri ve ödeme kurallarını her zaman havuzun kendi sitesinde doğrulayın.

1. Havuzun web sitesini ziyaret edin (veya hesap gerektirmeyen havuzlar için stratum adresini kaydedin).
2. Gerekliyse bir hesap oluşturun veya doğrudan cüzdan adresinizi kullanın.
3. Ödemeler için Zcash cüzdan adresinizi ekleyin.
4. Bölgenize uygun havuz stratum sunucusunu ve bağlantı noktasını kaydedin.

### Adım 4: Madencilik Yazılımını Kurun ve Yapılandırın

**ASIC'ler için (örnek: Bitmain Antminer):**

1. Web gösterge panelinde oturum açın.
2. Miner Configuration bölümüne gidin.
3. Havuz bilgilerini ekleyin:
   - URL: `stratum+tcp://zec.2miners.com:1010` (veya havuzun önerdiği uç nokta)
   - Kullanıcı adı: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Parola: `x` (veya havuzun belirttiği şekilde)
4. Kaydedin ve madencilik cihazını yeniden başlatın.

**GPU'lar için (örnek: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS` yerine ZEC adresinizi yazın ve bir işçi adı belirleyin. Varsa bölgesel sunucuları kullanın (ör. `eu.zec.2miners.com:1010`).

**Diğer yazılımlar için (ör. GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** 10–15 dakika çalıştırın; kabul edilen payları ve hash gücünü konsoldan kontrol edin.

### Adım 5: Madenciliğe Başlayın ve İzleyin

1. Madencilik yazılımını başlatın: Havuza bağlanacak ve pay göndermeye başlayacaktır.
2. Şunları kullanarak izleyin:
   - Havuz gösterge paneli (hesap gerektirmeyen havuzlarda cüzdan adresiyle arayın): Hash gücü, ödenmemiş bakiye ve istatistikler.
   - Yazılım konsolu veya ASIC gösterge paneli: Hatalar, sıcaklık (üreticinin sınırları içinde tutun).
   - Araçlar: Madencilik sistemini uzaktan yönetmek için HiveOS veya SimpleMining OS kullanın.
3. Ödemeler: Çoğu havuz minimum tutara ulaştığınızda otomatik ödeme yapar (ör. 0,05 ZEC). Havuz kurallarını kontrol edin.

### Foundry Zcash Pool İzleme

Foundry Zcash Pool kullanıcıları için:

- Madencilik cihazının performansını Foundry havuz gösterge panelinden izleyin.
- Şunları kontrol edin:
  - Etkin işçiler
  - Bildirilen hash gücü
  - Kabul edilen paylar
  - Tahmini ödüller
  - Ödeme durumu

Foundry bir PPLNS ödül modeli kullandığından, madencilik ödülleri yalnızca anlık hash gücüne değil, havuzun ödül dönemi boyunca sağlanan paylara bağlıdır.

Önerilen izleme uygulamaları:

- ASIC gösterge panelindeki hash gücünü Foundry tarafından bildirilen hash gücüyle karşılaştırın.
- Reddedilen veya geç kalan payları ya da bağlantı kararsızlığını araştırın.
- Çalışmama süresi gönderilen payları ve olası ödülleri azalttığından ağ bağlantısını kararlı tutun.

## Hash Gücü Elde Etmenin Diğer Yolları

- **Barındırmalı madencilik:** Makine size aittir; bir tesis elektrik, soğutma ve çoğu zaman onarımları üstlenir. Havuzu ve ödeme adresini yine siz seçersiniz. [minezec.org barındırmalı madencilik](https://minezec.org/hosting/) sayfasına bakın.
- **Hash gücü kiralama:** Bir pazar yerinden Equihash hash gücü kiralayın ve bunu bir havuza yönlendirin. Barındırmanız gereken bir donanım yoktur, ancak maliyetler kazancı aşabilir ve fiyatlar değişir. [minezec.org hash gücü kiralama](https://minezec.org/rental/) sayfasına bakın.

## Sovright: Test Ağı Havuzu ve Aktarma Ağı

Sovright (sovright.com), bir Stratum V2 madencilik havuzu ve ayrı bir blok aktarma ağı işletir. Bunlar farklı işler yaptığından aşağıda ayrı ayrı ele alınmaktadır.

### Madencilik Havuzu (mining.sovright.com)

Sovright havuzu ana ağda değil, herkese açık bir Zcash test ağında (NU6, Stratum V2) çalışır. Test ağı gerçek ZEC ödemesi yapmaz. Bunu kazanç elde etmek için değil, madencilik cihazınızın yapılandırmasını test etmek için kullanın.

- Başlamak için hesap gerekmez. Bir CPU veya ASIC Equihash madencilik cihazını havuza yönlendirin; paylarınız canlı bir gösterge panelinde görünür.
- Sovright ayrıca yalnızca havuzun verdiği işleri almak yerine kendi blok şablonlarını seçmek isteyen madenciler için açık kaynaklı bir Stratum V2 vekil sunucusu yayımlar:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Madencilik cihazınızı doğrudan havuz yerine vekil sunucuya yönlendirin:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1` gibi bir işçi adı kullanın.

- Sovright şeffaflık sayfası, korumalı işlemleri filtreleyen bazı havuzların aksine bu işlemler için “tümünü dahil et” politikası uygulandığını belirtir. Politikanın bağımsız olarak denetlenebilmesi için her bloğa imzalı bir tasdik eklenir.
- Örnek gösterge paneli verileri yerine kendi işçilerinizi takip etmek için mining.sovright.com adresinde bir hesap oluşturun (Google veya e-posta ile oturum açma).

### Aktarma Ağı (relay.sovright.com)

Sovright ayrıca Zcash ana ağında herkese açık bir blok aktarma ağı işletir. Bir havuz blok bulduğunda, bu bloğun ağın geri kalanına ne kadar hızlı ulaştığı, ne sıklıkla yetim kalacağını belirler; yetim kalması, bloğun yayılma yarışını ve ödülünü kaybetmesi anlamına gelir. Aktarma ağı, ileri hata düzeltmeli kompakt blok aktarımı kullanarak blokları dört bölgeye iletir.

Herkese açık gösterge paneli etkiyi canlı olarak gösterir: Aktarma ağına bağlı bölgeler yeni blokları, sıradan eşler arası yayılımın aldığı sürenin yarısından çok daha kısa sürede görür ve gösterge paneli ağın canlı yetim blok oranını takip eder.

Bu, bireysel madenciler için değil, havuz işletmecileri için bir altyapıdır. Sovright açık kaynaklı mining-infra deposu, bulunan blokları yerel P2P'den daha hızlı biçimde ağa dağıtan bir submitblock aktarma ağ geçidini belgeler. Bağlanmak için aktarma ağı eş adresleri ve bir kimlik doğrulama anahtarı almak üzere doğrudan Sovright ile iletişime geçin (support@sovright.com).

## Kendi Zebra düğümünüz üzerinden madencilik

Yukarıdaki yöntemlerin tamamı madencinizi (miner) başkasının havuzuna (pool) yönlendirir. Diğer yol ise kendi düğümünüzü (node) çalıştırıp madencilik (mining) yazılımınızın bu düğümden iş istemesini sağlamaktır. zcashd 18 Temmuz 2026'da durdurulduğundan, bu bölümde ele alınan düğüm olan [Zebra](/zcash-tech/zebra-full-node) kullanılır.

Zebra'ın görevi sınırlı ve belirgindir: Blok (block) şablonları oluşturur ve RPC arayüzü üzerinden çözülmüş blokları kabul eder. Hash işlemini madencilik yazılımı yapar ve ödüllerin birden fazla madenci arasında paylaştırılması havuz yazılımının görevidir. Tek başına madencilik yaparak blok bulup bulamayacağınız, ağın hash hızındaki payınıza bağlıdır; bu bölümde bu pay tahmin edilmeye çalışılmamaktadır. Bu nedenle, bu sayfanın giriş bölümünde çoğu kullanıcıya tek başına madencilik önerilmemektedir.

Adımlar, Zebra Kitabı'nın 8 Ekim 2026 tarihindeki hâliyle iki sayfasını izler: [Zebra ile Zcash madenciliği](https://zebra.zfnd.org/user/mining.html) ve [Docker içinde Zebra ile madencilik](https://zebra.zfnd.org/user/mining-docker.html). Anahtar adları ve varsayılan değerler sürümler arasında değiştiğinden, bunlara güvenmeden önce Kitabı kontrol edin.

### Ödülü alacak adresi ayarlayın

Varsayılan ayarlarla bir yapılandırma dosyası oluşturun, ardından dosyayı düzenleyin:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Bir madenci adresi (address) gereklidir ([Kitap: Madenci adresi](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra, şeffaf (transparent) bir P2PKH veya P2SH adresini, bir Sapling adresini ya da bir Birleşik Adresi (Unified Address) kabul eder. Birden fazla alıcısı olan bir Birleşik Adres için Kitap, Zebra öğesinin “önce Orchard, ardından Sapling ve son olarak şeffaf olanı tercih ederek” tek bir alıcıya ödeme yaptığını belirtir.

Aynı `[mining]` bölümüne iki isteğe bağlı anahtar eklenebilir:

| Anahtar | Ne işe yarar | Sınır |
|---|---|---|
| `extra_coinbase_data` | Madencilik yaptığınız her bloğun coinbase girdisine, Zebra öğesinin kendi işaretinden sonra havuz adı gibi herkese açık bir etiket ekler ([Kitap](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bayt. Bu sınırın üzerinde “Zebra başlamayı reddeder” |
| `miner_memo` | Ödül çıktısına korumalı (shielded) bir memo ekler. `extra_coinbase_data` aksine herkese açık değildir: Yalnızca alıcı adresin görüntüleme anahtarına (viewing key) sahip biri bunu okuyabilir ([Kitap](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bayt. Yalnızca ödül korumalı bir alıcıya gittiğinde çalışır. Şeffaf bir adresle kullanıldığında “sessizce etkisiz kalır” |

### RPC bağlantı noktasını açın

Madencilik yazılımı Zebra ile JSON-RPC üzerinden iletişim kurar; dinlenecek bir adres vermediğiniz sürece JSON-RPC kapalı kalır ([Kitap: RPC bölümü](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232, Mainnet üzerindeki standart RPC bağlantı noktasıdır. `127.0.0.1`, bağlantı noktasına yalnızca aynı makineden erişilmesini sağlar.

Zebra 2.0.0 sürümünden bu yana, zcashd tarafından kullanılana benzer bir yöntemle bir çerez RPC bağlantı noktasını korur. Zebra, RPC uç noktası başladığında çerezi yazar ve kapanışta siler. Dosya varsayılan olarak Zebra önbellek dizininde bulunur; örneğin Linux üzerinde `/home/user/.cache/zebra/.cookie` konumundadır ve tek bir satır içerir:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` dosyanın konumunu değiştirir. `rpc.enable_cookie_auth = false` ise kontrolü ve onunla birlikte RPC bağlantı noktasındaki tek kimlik doğrulama yöntemini kapatır: Bundan sonra bağlantı noktasına erişebilen her şey onu çağırabilir.

### Zebra uygulamasını başlatın ve eşitlenmesini bekleyin

```bash
zebrad
```

Zebra yapılandırmayı varsayılan konumdan okur. Başka bir dosya kullanmak için `-c /path/to/zebrad.toml` belirtin. Eşitlemenin tamamlanmasını bekleyin. Tamamlandığında günlükte `sync_percent=100.000%` görünür ([Kitap: zebra'yı çalıştırma](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Tam Düğüm (full node)](/zcash-tech/zebra-full-node) sayfasında donanım ve disk alanı ele alınmaktadır.

### getblocktemplate ile kontrol edin

`getblocktemplate`, madencilik yazılımının iş almak için yaptığı çağrıdır; dolayısıyla en hızlı test de budur ([Kitap: Kurulumu test etme](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). `__cookie__:PASSWORD` yerine çerez dosyanızın içeriğini koyun:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Çalışan bir kurulum, aralarında `previousblockhash`, `coinbasetxn`, `target` ve `height` bulunan, bir madencinin ihtiyaç duyduğu alanları içeren bir `result` nesnesi döndürür. `extra_coinbase_data` ayarladıysanız Kitap, etiketinizi `coinbasetxn.data` içinde nasıl bulacağınızı açıklar.

### Madencilik yazılımınızı buna yönlendirin

Madencilik veya havuz yazılımınıza RPC uç noktasını, `127.0.0.1:8232` değerini ve çerezdeki kullanıcı adı ile parolayı verin. Kitap, Zebra öğesinin “çoğu madencilik havuzu yazılımını çalıştırmak için gereken RPC yöntemlerini desteklediğini” belirtir ([Kitap: Madencilik havuzu çalıştırma](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Yazılım seçmeden önce Kitap'tan iki not:

- **s-nomp yalnızca test amaçlıdır.** Kitap, s-nomp kurulumunu “deneysel” olarak nitelendirir ve s-nomp'un “NU5 ile uyumlu olmadığını, bu nedenle bazı madencilik işlevlerinin devre dışı bırakıldığını” belirtir. [Testnet rehberi](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html), s-nomp'un “NU5 veya sonraki ağ yükseltmeleri (network upgrade) için resmî olarak güncellenmediğini” de ekler ve üretim ortamındaki madencileri güncel yükseltmeleri destekleyen havuz yazılımlarına yönlendirir.
- **Zebra hazır bir yığın sunar.** Zebra deposunda, Zebra öğesini bir madencilik havuzuyla ve isterseniz bir CPU madencisiyle birlikte başlatan, [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) içinde bir Docker Compose kurulumu bulunur. İçindeki havuz s-nomp'tur ve siz değiştirmediğiniz sürece Testnet üzerinde başlar; bu nedenle onu bileşenlerin nasıl çalıştığını öğrenmenin bir yolu olarak değerlendirin.

### Docker yolu

Kitap'taki en kısa yol, adresin ve RPC bağlantı noktasının ortam değişkenleri olarak aktarıldığı `zfnd/zebra` Docker imajıdır ([Kitap: Docker içinde Zebra ile madencilik](https://zebra.zfnd.org/user/mining-docker.html)). Aşağıdaki komut, tek bir değişiklikle Kitap'taki komuttur: RPC bağlantı noktasını yalnızca ana makinenin geri döngü adresinde yayımlar; böylece diğer makineler ona erişemez.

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

- **`0.0.0.0` değerini `ZEBRA_RPC__LISTEN_ADDR` içinde tutun.** Bu, Zebra öğesinin kapsayıcı içinde dinlediği adrestir. Docker, yayımlanan bir bağlantı noktasını kapsayıcının kendi ağ arayüzüne yönlendirir; dolayısıyla kapsayıcı içinde `127.0.0.1` üzerinde dinleyen bir Zebra, ana makineden bile olsa bağlantıyı almaz. `-p` önündeki `127.0.0.1:`, bağlantı noktasına ağdan erişilmesini engeller.
- **Kitap'taki komut**, RPC bağlantı noktasını `-p 8232:8232` ile yayımlar; bu da onu ana makinenin tüm ağ arayüzlerinde açar.
- **Testnet üzerinde pratik yapmak için** `-e ZEBRA_NETWORK__NETWORK="Testnet"` ekleyin, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232` ayarlayın, `-p 18233:18233` ve `-p 127.0.0.1:18232:18232` bağlantı noktalarını yayımlayın ve bir Testnet adresi verin. Bir Mainnet adresi Zebra öğesinin Testnet üzerinde başlamasını engeller; bunun tersi de geçerlidir.

Madencilere ödeme yapılması ve cüzdanın (wallet) yönetilmesi bu bölümün kapsamı dışındadır. Cüzdanla ilgili bilgi için [Zallet](/zcash-tech/zallet) sayfasına bakın.

## İpuçları ve En İyi Uygulamalar

- **Kârlılık:** Hesaplayıcıları kullanın (WhatToMine, [minezec.org hesaplayıcısı](https://minezec.org/calculator/)). Rakamlar ZEC fiyatına, ağın hash hızına ve elektrik tarifelerine göre değişir. Tahminler için güncel referans makine bir Z15 Pro modelidir.
- **Gizlilik (privacy):** Birleşik (`u1…`) adresleri ve hesap gerektirmeyen havuzları tercih edin. Şeffaf ödemeleri gecikmeden korumalı hâle getirin. Adresleri yeniden kullanmaktan kaçının.
- **Güvenlik:** Güçlü parolalar kullanın; havuzlarda ve cüzdanlarda 2FA'yı etkinleştirin. Özel anahtarları asla paylaşmayın. Varsayılan ASIC kimlik bilgilerini değiştirin.
- **Sorun giderme:** Hiç pay almıyorsanız güvenlik duvarını, antivirüsü veya yapılandırma hatalarını kontrol edin. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) veya Reddit r/zec gibi forumlara katılın.
- **İzleme:** ASIC gösterge panelindeki (dashboard) hash hızını havuzun bildirdiği hash hızıyla karşılaştırın. Reddedilen veya geçerliliğini yitirmiş payları inceleyin. Kararlı bir bağlantı sağlayın.
- **Çevre:** Madencilik enerji tüketir; mümkünse yenilenebilir kaynaklar kullanın. Isının yeniden kullanılması, daha soğuk iklimlerde maliyetin bir kısmını karşılayabilir.
- **Güncellemeler:** Zcash gelişmeye devam ediyor. Ağ değişiklikleri için resmî kaynakları kontrol edin.

## İlgili sayfalar

- [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) — havuz listeleri ve karşılaştırmaları
- [Zcash Para Politikası](/start-here/zcash-monetary-policy) — blok ödülleri ve ihraç
- [Cüzdanlar](/using-zcash/wallets) — ödemeler için bir cüzdan seçin
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — kendi düğümünüzü çalıştırın
- [minezec.org](https://minezec.org/) — gizlilik odaklı madencilik saha rehberi (evde, barındırmalı, kiralık ve hesap gerektirmeyen havuzlar)
