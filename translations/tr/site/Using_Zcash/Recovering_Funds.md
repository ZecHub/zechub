# Zcash Cüzdan Fonlarının Kurtarılması

> **NU7 6 Kasım 2026'da (UTC), 3.543.405 numaralı blokta (block) Mainnet'te etkinleştirildi.** Sürüm 4 işlemlerine (transaction) izin vermez ([ZIP 2003](https://zips.z.cash/zip-2003)) ve Sprout fonları yalnızca sürüm 4 işlemlerinde harcanabildiğinden, eski Sprout havuzundan (pool) çıkış için kullanılan geçiş yolu artık çalışmıyor.
>
> **Sprout artık buzda donmuş durumda.** Mevcut araçlar artık Sprout fonlarını Sapling, şeffaf adreslere veya başka bir hedefe taşıyamıyor. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakır; ancak şu anda böyle bir yöntem planlanmıyor. Sprout anahtarlarına sahipseniz onları güvende tutun.

Hangi kurtarma yolunun işe yarayacağı, hâlâ nelerin elinizde olduğuna ve fonların nerede bulunduğuna bağlıdır. Kurtarma ifadeleri (seed phrase), harcama anahtarları, görüntüleme anahtarları ve cüzdan dosyaları birbirinin yerine kullanılamaz. Bir kurtarma ifadesinden birçok cüzdan için cüzdan anahtarları türetilebilir; ancak bu, her eski anahtarın veya cüzdan dosyasının yerini tutmaz. Bir görüntüleme anahtarı korumalı hareketleri gösterebilir, ancak harcamaya yetki veremez.

## Güvenlik ve sorumluluk

Kullanıcıların özel anahtarlarla işlem yapmanın içerdiği riskleri anlaması ve bu anahtarları yetkisiz erişime karşı koruması çok önemlidir. Fonların güvenliği, kullanıcının özel anahtarlarını koruma sorumluluğunu yerine getirmesine bağlıdır. Kurtarma için doğru harcama yetkisine ve fonların bulunduğu havuz için şu anda desteklenen bir yola sahip olmanız gerekir. Kurtarma materyallerinizi gizli tutun ve kurtarma ifadelerinizi, harcama anahtarlarınızı veya cüzdan dosyalarınızı güvendiğiniz kişiler dışında kimseyle paylaşmayın.

## Elinizdekilerle başlayın

> **Başlamadan önce:** Önce **neyi kurtardığınızı ve elinizde hâlâ hangi kurtarma materyalinin bulunduğunu** belirleyin. Güncel bir cüzdan tohumu (seed) veya desteklenen, Sprout olmayan bir harcama anahtarı için yalnızca olağan bir geri yükleme yeterli olabilir. Zecwallet Lite tohumu, eski bir `wallet.dat` veya bağımsız bir Sapling ya da Sprout harcama anahtarı gibi eski materyaller için özel bir kurtarma yolu gerekebilir.
>
> Fonların **Sprout** içinde olduğunu düşünüyorsanız, kurtarma için zaman ayırmadan önce harcama yetkinizin hâlâ bulunduğunu doğrulayın. Yalnızca bir `zc...` adresi veya görüntüleme materyali, fonları taşımak için yeterli değildir.
>
> **YWallet, Ironwood sonrasında Zcash desteği sunmamaktadır.** Desteklenen tohumlardan ve anahtarlardan yapılan olağan, Sprout dışındaki geri yüklemeler için **Zkool** kullanın. Zecwallet Lite kurtarma işlemleri, eski cüzdan dosyaları ve bağımsız Sapling/Sprout harcama anahtarları için **Argos** kullanın. **Sprout** için ilk olarak Argos yolunu deneyin; kapsamlı alan kılavuzunda eski yan dosya yedeği açıklanmaktadır.
>
> Aşağıdaki tabloyu, **gerçekte elinizde ne olduğuna** göre kullanın; daha önce kullandığınızı hatırladığınız kurtarma aracına göre değil.

| Elinizde olan | Buradan başlayın |
| --- | --- |
| Güncel veya yakın zamanda bakımı yapılmış bir cüzdandan kurtarma ifadesi ya da desteklenen **korumalı olmayan Sprout harcama anahtarı**; buna eski YWallet Zcash materyalleri de dahildir | [Zkool](#fund-recovery-with-zkool) |
| Yalnızca **görüntüleme anahtarı** | Zkool, salt okunur erişim için desteklenen görüntüleme anahtarlarını içe aktarabilir; ancak bir görüntüleme anahtarı kurtarma amacıyla harcama yetkisi veremez. İlgili kurtarma ifadesini veya harcama anahtarını bulun. |
| 24 kelimelik bir **Zecwallet Lite** kurtarma ifadesi | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Bir Zecwallet Lite veya zcashd `wallet.dat` ya da bağımsız bir Sapling / Sprout harcama anahtarı | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). 18 Eylül 2026 itibarıyla v1.3.0 güncel ve tercih edilen sürümdür; `wallet.dat` ve Sprout kurtarması için v1.2.0 veya sonraki sürümleri kullanın. |
| Argos tarafından işlenemeyen Sprout materyalleri veya eski bileşenleri kendi denetiminizde tutmak istediğiniz bir kurtarma işlemi | [kapsamlı saha kılavuzundaki](/research/zec-pool-migration/view) eski sidecar yedekleme yolunu kullanın. |
| Çalışan bir kurtarma ifadeniz veya harcama anahtarınız yok, ancak kilitli bir cihazınız, unuttuğunuz bir parolanız ya da arızalı bir diskiniz var | [Profesyonel kurtarma](#professional-recovery-when-you-do-not-have-the-seed). Çalışan bir kurtarma ifadesini veya harcama anahtarını, talep etmediğiniz hâlde sizinle iletişime geçen birine asla göndermeyin. |

## Eski korumalı fonlar: Sprout, Sapling ve Orchard

Daha eski korumalı ZEC birimlerinin kurtarma sırasında başka bir havuza taşınması gerekebilir. İzlenecek yol, fonların şu anda hangi korumalı havuzda bulunduğuna bağlıdır.

### Hangi havuz için hangi yol izlenmeli?

| Fonlarınızın bulunduğu yer | Taşıma yolu | Yapılması gereken |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | `wallet.dat` veya bağımsız bir Sprout harcama anahtarınız varsa önce güncel Argos kurtarma yolunu deneyin. Argos uygun değilse kapsamlı saha kılavuzundaki eski sidecar yedekleme yolunu kullanın. Sprout önce Sapling havuzuna aktarılmalı, ardından Ironwood havuzuna taşınmalıdır. NU7 etkinleştirildiğinden beri (3.543.405 numaralı blok), Sprout fonları Mainnet'te taşınamıyor; yukarıdaki nota bakın. |
| **Sapling** | **Sapling → Ironwood** | Sprout kurtarma ortamına gerek yoktur. Kendi Sapling hesabınızı kurtarabilen veya bu hesaptan harcama yapabilen ve Ironwood işlemleri oluşturabilen güncel bir cüzdan kullanın. Yalnızca Ironwood desteğinin bulunması, eski Sapling kurtarma desteği olduğunu kanıtlamaz. |
| **Orchard** | **Orchard → Ironwood** | Orchard yalnızca çıkış için kullanılabilir. Güncel ve uyumlu bir cüzdanın yerleşik Orchard'dan Ironwood'a geçiş akışını kullanın. Bkz. [Kurtarılan fonlar ve Ironwood havuzu](#recovered-funds-and-the-ironwood-pool). |

### Beş soruluk karar akışı

1. **Sprout havuzunda mı?** Yalnızca bir kurtarma ifadesine sahip olmanız, Sprout için değil, sonraki Sapling/Orchard dönemi için geçerli bir kurtarma yoluna işaret eder. Bir `zc...` adresi veya geri yüklenen cüzdanın Sprout bakiyesi bildirmesi, fonların Sprout havuzunda olduğuna işaret eder.
2. **Hangi kurtarma materyallerine sahipsiniz?** `wallet.dat`, eski bilgisayarı veya veri dizinini, bir `z_exportwallet` yedeğini ya da dışa aktarılmış bir Sprout harcama anahtarını arayın. Yalnızca bir `zc...` adresine sahip olmanız yeterli değildir.
3. **Argos mi, eski sidecar yedekleme yolu mu?** `wallet.dat` veya bağımsız bir Sprout harcama anahtarınız varsa ve yalnızca fonları taşımak istiyorsanız önce [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) yolunu deneyin. Argos materyalleri işleyemiyorsa veya tüm kurtarma altyapısını kendi denetiminizde tutmak istiyorsanız kapsamlı saha kılavuzundaki eski sidecar yedekleme yolunu kullanın.
4. **Zaten eşitlenmiş, budanmamış bir zcashd veri dizininiz var mı?** Bu yalnızca eski sidecar yedekleme yolu için önemlidir. Mevcut düğüm verilerini yalnızca sistem düzgün biçimde kapatıldıktan sonra kopyalayın; aksi hâlde saha kılavuzunda anlık görüntü veya sıfırdan başlama seçenekleri açıklanıyor.
5. **Fonlar nereye aktarılacak?** **Ironwood.** Sprout önce Sapling havuzundan geçer; çünkü Sprout'tan Ironwood'a doğrudan tek bir işlem yoktur. Sapling havuzunda durmayın.

### Kapsamlı ZEC Havuzu Taşıma Saha Kılavuzu

Ayrıntılı kurtarma yolları, komutlar, ücretler, donanım gereksinimleri, gizlilikle ilgili hususlar, sorun giderme ve kaynak notları dâhil olmak üzere taşıma işlemlerine ilişkin eksiksiz başvuru kaynağı için kapsamlı kılavuzu okuyun.

**Sürüm 1.1 · 18 Eylül 2026'da güncellendi**

[ZEC Havuzu Taşıma Saha Kılavuzu'nun tamamını ZecHub](/research/zec-pool-migration/view) adresinde okuyun

## Zkool ile Fon Kurtarma

[Zkool](https://github.com/hhanh00/zkool2/releases), aynı geliştiricinin YWallet projesinin bakımı sürdürülen Zcash halefidir. Eski Sapling anahtarları da dâhil olmak üzere şeffaf ve modern korumalı kurtarma yollarını destekler, ancak **Sprout desteği yoktur**.

Burada iki durum ele alınıyor:

1. Kurtarma ifadesi, özel anahtar veya görüntüleme anahtarı kullanarak **hesabı geri yükleme**
2. Yalnızca şeffaf adresleri desteklemiş bir cüzdandan **fonları aktarma**

### 1) Hesabı geri yükleme

1. [sürümler sayfasından](https://github.com/hhanh00/zkool2/releases) Zkool uygulamasını yükleyip açın.
2. **Account Manager** ekranında (ana sayfa), **New Account** ekranına gitmek için **+** düğmesine dokunun.
3. Bu hesabı tanımlamak için bir **Account Name** girin.
4. **Restore Account?** seçeneğini etkinleştirin. Böylece anahtar ve başlangıç yüksekliği alanları görünür.
5. Anahtarınızı **Key (Seed Phrase, Private Key, or Viewing Key)** alanına yapıştırın. Zkool kurtarma ifadelerini, Sapling gizli anahtarlarını, şeffaf genişletilmiş anahtarları ve desteklenen görüntüleme anahtarlarını kabul eder. Görüntüleme anahtarı salt okunurdur ve harcama yetkisi veremez.
6. Eski bir hesap için **Birth Height** girin. Zkool bu yükseklikten önceki blokları taramaz; bu nedenle emin değilseniz cüzdandaki ilk hareketten daha eski bir yükseklik seçin. Çok geç bir başlangıç yüksekliği belirlemek, gerçek işlemlerin eksik görünmesine neden olabilir.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hesabı kaydedin ve ardından eşitleyin.

### Başka bir cüzdandaki kurtarma ifadesini geri yükleme

Kurtarma ifadesi, ZODL (eski adıyla Zashi), Zingo veya zcashd dâhil olmak üzere ZIP 316 standardını izleyen bir cüzdandan geldiyse **Advanced Options** seçeneğini etkinleştirin ve kaydetmeden önce **Use Internal Change** seçeneğini açın.

ZIP 316 ayrı bir dahili/değişim adresi kullanır. Bu hesaplardan birini **Use Internal Change** seçeneğini etkinleştirmeden geri yüklemek, fonlar hâlâ mevcut olsa da değişim çıktılarının eksik görünmesine neden olabilir.

**Advanced Options** bölümünde iki alan daha bulunur:

- **Extra Passphrase (optional)**, yalnızca orijinal cüzdanda kullanıldıysa
- **Account Index**, orijinal cüzdan tek bir kurtarma ifadesinde birden fazla hesap barındırıyorsa. Fonlar başka bir dizinde olabilir.

> **Bu iki seçenek yalnızca Key alanında geçerli bir kurtarma ifadesi olduğunda görünür.** Alan boşsa veya özel ya da görüntüleme anahtarı içeriyorsa Zkool yalnızca **Use Internal Change** ve **H/W Ledger** seçeneklerini gösterir. Önce kurtarma ifadesini yapıştırın, ardından Advanced Options bölümünü açın.

### 2) Yalnızca şeffaf adresleri destekleyen bir cüzdandaki fonları aktarma

Eski cüzdan veya hesapta yalnızca **şeffaf ZEC** varsa önce hesabı geri yükleyin, kullanılmış tüm şeffaf adresleri bulun ve ardından fonları denetiminizdeki güncel bir korumalı adrese taşıyın. Eski bir cüzdan markasının her zaman yalnızca şeffaf adresleri desteklediğini varsaymayın; bazı ürünler daha sonraki sürümlerinde korumalı adres desteği ekledi.

1. Yukarıdaki adımları izleyerek hesabı geri yükleyin.
2. Hesabı açıp **Receive Funds** sayfasına gidin.
3. Üst çubuktaki büyütece dokunun (**Find other transparent addresses**). Ledger ve Exodus gibi adresleri dönüşümlü kullanan cüzdanlar tek bir kurtarma ifadesinden çok sayıda şeffaf adres üretir; bu seçenek, fon bulunan adresleri bulur.
4. **Ardından hesabı sıfırlayıp eşitleyin.** Yeni bulunan adresler bakiyelerini ancak sonraki taramada alır; bu adımı atlarsanız fon aktarımı hiçbir şey bulmamış gibi görünür.
5. **Send** sayfasına gidin. Bakiyenin yanında 3 simge düğmesi bulunur. Düğmelerde metin etiketi yoktur; adlarını görmek için üzerlerine gelin veya uzun basın:
   - **Shield One** (çizgili kalkan), her seferinde tek bir şeffaf adresteki fonları taşır.
   - **Shield All** (dolu kalkan), tüm şeffaf adreslerdeki fonları tek seferde taşır.
   - **Unshield All** (açık asma kilit), ters yönde, şeffaf bir adrese aktarım yapar.

> **Shield One daha gizli bir seçenektir.** Birden fazla adresi tek işlemde korumalı havuza taşımak, bu adresleri kamuya açık şekilde aynı kişiye bağlar. Zkool, Shield All işlemini başlatmadan önce bu konuda kendisi de uyarı gösterir.

6. İşlemi gözden geçirip gönderin.

Unshield All seçeneği, yalnızca şeffaf adresleri kabul eden bir borsaya para çekerken kullanışlıdır. Korumalı adresler varsa korumalı havuza aktarma düğmeleri, şeffaf adres varsa da Unshield All düğmesi görünür.

## Zecwallet Lite ve Argos ile eski cüzdan kurtarma

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) artık bakımı yapılmayan ve deposu arşivlenmiş bir projedir. Kurtarma ifadesi türetme yöntemi güncel cüzdanların kullandığı düzenden farklıdır; bu nedenle aynı ifadeyi modern bir cüzdana aktarmak, Zecwallet Lite tarafından türetilen ek adreslerdeki fonları bulamayabilir. Sovright tarafından geliştirilen [Argos](https://argos.sovright.com), bu ve diğer eski kurtarma durumları için tasarlanmış bir masaüstü kurtarma ortamıdır.

Argos, Zecwallet Lite kurtarma ifadelerini ve cüzdan dosyalarını, zcashd `wallet.dat` anahtarlarını, bağımsız Sapling genişletilmiş harcama anahtarlarını ve Sprout harcama materyallerini okuyabilir. Sprout kurtarması için yalnızca bir Zecwallet Lite kurtarma ifadesine sahip olmanız yeterli değildir; bu anahtarlar ayrı olarak oluşturulmuştur. Argos günlük kullanım için değil, kurtarma için tasarlanmış bir araçtır: kaynak materyali yerel olarak inceleyin, tarama yapın ve ardından fonları denetiminizdeki bakımı sürdürülen bir cüzdana aktarın.

Least Authority, aracı [denetledi](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Kurtarma işlemi ücretsizdir. Fonları aktarırken isteğe bağlı olarak Sovright için bağış yapılması istenebilir.

> **Kurtarma ifadenizi asla bir web sitesine girmeyin.** Argos sitesi yalnızca indirme bağlantısını ve [kullanıcı kılavuzunu](https://argos.sovright.com/guide.html) sunar. Anahtarlar imzalı masaüstü uygulamasında kalır. Doğrulama, BIP-39 sağlama toplamı kullanılarak yerel olarak yapılır. Tarama başladığında kurtarma ifadesi alanı temizlenir. “Fonlarınızı kurtarmanıza yardımcı olmak için” sizden bu ifadeyi isteyen biri dolandırıcıdır.

### Argos uygulamasını açmadan önce

1. Masaüstü uygulamasını [resmî Argos sitesinden](https://argos.sovright.com) veya [GitHub sürümler sayfasından](https://github.com/sovright/argos/releases) indirin. Yayımlandıklarında sağlama toplamlarını veya imzaları doğrulayın.
2. Güncel Argos sürümünü kullanın. 18 Eylül 2026 itibarıyla **v1.3.0** güncel ve tercih edilen sürümdür. **`wallet.dat` ve Sprout kurtarması için v1.2.0 veya sonraki sürümleri kullanın.** 1.1.0'dan eski sürümler hâlâ tarama yapabilir, ancak ağın reddettiği Ironwood öncesi kurallara göre fon aktarım işlemleri oluşturur; güncelleyin ve yeniden deneyin.
3. Güvendiğiniz bir bilgisayarda çalışın. Tam disk şifrelemesi kullanmanız önerilir. Kurtarma ifadesi, parola veya harcama anahtarı görünür durumdayken ekranınızı paylaşmayın.
4. [ZODL](https://zodl.com/) gibi, denetiminizdeki bakımı sürdürülen bir cüzdandan alınmış bir Birleşik Adres hazırlayın. Argos uygulamasına yapıştırmadan önce adresi o cüzdanda doğrulayın.

### Kurtarma ifadesiyle kurtarma

1. Argos uygulamasını açın ve **I have my 24-word seed phrase** seçeneğini belirleyin. Kurtarma ifadesiyle kurtarma için cüzdan dosyası gerekmez.
2. İfadeyi yapıştırın ve **Validate seed** düğmesine tıklayın. İfadenin geçerli olduğu belirtilirse devam edin.
3. **Birthday block height** girin veya cüzdanın oluşturulduğu zamana ilişkin en yakın tahmini belirtin. Daha erken bir yükseklik, çok geç bir tahminde bulunmaktan daha yavaştır ama daha güvenlidir.
4. Sunucu ayarlarında güncel sunucu ön ayarını kullanın veya lightwalletd URL'lerini girin. Virgülle ayrılmış URL'ler sırayla denenir. Herkese açık örnekler:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Hedef Birleşik Adresi yapıştırın.
6. **start scan** düğmesine tıklayın. Tarama, başlangıç yüksekliğine bağlı olarak dakikalar veya günler sürebilir. Çalışma alanından çıkıp yeniden açabilirsiniz; tarama kaldığı yerden devam eder.
7. Tarama tamamlandığında bakiyeleri, ücret tahminini ve hedef adresi gözden geçirin, ardından **sweep** düğmesine tıklayın.

Fon aktarım işleminin ağa yayınlanması geri alınamaz. İlgili tüm havuzlardaki fonlar aktarılana ve hedef cüzdanda beklenen fonlar görünene kadar orijinal cüzdan dosyasını saklayın. Kurtarma tamamlandığında eski sırları yeni işlemler için kullanmayı sürdürmek yerine kullanımdan kaldırın.

### Cüzdan dosyaları ve bağımsız anahtarlar

Karşılama ekranındaki **I have a wallet file** seçeneği, Zecwallet Lite dosyalarını, bir zcashd `wallet.dat` dosyasını veya bağımsız Sapling genişletilmiş harcama anahtarlarını kapsar. Bağımsız Sprout harcama anahtarlarının kurtarılması, Argos aracının Sprout kurtarma yolu/CLI'si üzerinden yapılır.

Argos, cüzdan dosyalarını değiştirmeden okur. Cüzdan şifrelenmişse istendiğinde parolayı girin; parola bellekte kullanılır ve diske yazılmaz. Taramaya başlamadan önce şeffaf, Sapling ve Sprout anahtarlarının sayılarını gözden geçirin.

Görüntüleme anahtarları, harcamaya yetki veremedikleri için fon aktarımında kabul edilmez.

### Sprout notları

Bir Zecwallet Lite kurtarma ifadesinden Sprout anahtarları türetilemez. Bu anahtarlar ayrı olarak oluşturulmuştur. Sprout anahtarlarını bir zcashd `wallet.dat` dosyasından veya CLI'deki bağımsız bir harcama anahtarından kurtarın.

Dosyada harcanabilir note verileri ve önbelleğe alınmış bir tanık zaten varsa Argos, Zincir taraması yapmadan **Sprout fonlarını aktar** seçeneğini sunabilir. Aksi hâlde P2P ağı üzerinden kaldığı yerden devam edebilen tam blok taraması yapabilir. Bu tarama kapsamlıdır ve yavaştır. Oluşturduğu kontrol noktası harcama yetkisi verdiğinden, onu orijinal cüzdan gibi koruyun.

Sprout değeri yalnızca Sapling havuzuna aktarılabilir. Sapling fonları onaylanıp harcanabilir hâle geldikten sonra, kurtarılan Sapling hesabını destekleyen güncel bir cüzdan kullanarak bunları **Ironwood** havuzuna taşıyın. Sapling havuzunda durmayın.

## Kurtarılan fonlar ve Ironwood havuzu

Ironwood (NU6.3) yükseltmesi 28 Temmuz 2026'da etkinleştirildiğinden beri Orchard havuzu yalnızca harcama için kullanılabiliyor. Bu havuza yeni değer giremez; mevcut değerler turnikeden Ironwood havuzuna çıkar.

Kurtardığınız fonlar Orchard havuzundaysa **güncel bir cüzdanın yerleşik taşıma akışını** kullanarak bunları Ironwood havuzuna taşıyın. Orchard, NU6.3 sürümünden sonra yalnızca çıkış için kullanılabilir.

Zkool 6.37.0, 12 Kasım 2026 itibarıyla günceldir ve Ironwood desteği sunar. 6.35.0 veya sonraki sürümleri kullanın: daha eski sürümler NU7 aracının Mainnet'teki etkinleştirme yüksekliğini (3.543.405 numaralı blok) bilmediğinden, NU7 öncesi kurallara göre işlemler oluşturur ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Gizlilik odaklı taşıma tasarımı, ZIP 318'e uygunluk iddiasıyla aynı şey değildir. Güncel diğer cüzdanlar, ZIP 318 tarzı aşamalı taşıma yöntemlerini kullanabilir. Elle bir tutar veya takvim belirlemek yerine, yüklediğiniz cüzdanın güncel taşıma ekranındaki yönergeleri ve sürüm notlarını izleyin.

Aşamalı bir taşıma birden fazla işlem gerektirebilir; bu nedenle toplam ücret tek seferlik bir aktarımdan daha yüksek olabilir.

> **Taşıma tutarları herkese açıktır.** Değer turnikeden geçerken gönderici ve alıcı korumalı kalmasına rağmen tutar ve blok yüksekliği Zincir üzerinde görünür. Gizliliğin önemli olduğu durumlarda cüzdanın yerleşik özel/aşamalı taşıma politikasını kullanın ve uygun olduğunda Tor veya başka bir güvenilir gizlilik katmanı gibi ağ düzeyinde gizlilik çözümlerinden yararlanın. Ağ gizliliği IP bağlantınızı gizleyebilir; herkese açık geçiş tutarını gizlemez.

## ZExCavator ile Derin Kurtarma

[ZExCavator](https://github.com/zingolabs/zexcavator), şu anda Zecwallet Lite cüzdan dosyalarına ve cüzdan biçimleri arasında geçişe odaklanan, **geliştirme aşamasındaki** bir Zingo Labs kurtarma projesidir. README dosyası şu anda fonlarını kurtarmak isteyen kullanıcılara, daha kapsamlı ZeWIF desteği geliştirilirken **Zingolib** dışa aktarma seçeneğini kullanmalarını öneriyor.

Bu aracı varsayılan kurtarma yolu olarak değil, ileri düzey veya uç durumlara yönelik bir araç olarak değerlendirin. Standart Zecwallet Lite kurtarma ifadeleri, cüzdan dosyaları, zcashd `wallet.dat` anahtarları ve desteklenen bağımsız harcama anahtarları için önce Argos aracını deneyin. ZExCavator ile kurtarılan her şeyi kullanmadan önce bakımı sürdürülen bir cüzdanda doğrulayın.

## Kurtarma ifadeniz yoksa profesyonel kurtarma

Kurtarma ifadesi veya anahtar kayıpsa kendi barındırdığınız bir geri yükleme işlemini başlatamazsınız. Bu durumda olan bazı kişiler, unuttukları parolalar, donanım arızaları veya okunamayan diskler için profesyonel kurtarma şirketlerinden yararlanır.

Bu yöntem, hâlâ elinizde olan bir kurtarma ifadesini geri yüklemekle aynı değildir. Çalışan bir kurtarma ifadesini, sizin için “kurtarmayı” teklif eden hiç kimseye vermeyin. Bu hizmetin dolandırıcılık amaçlı sürümü yaygındır.

[Unciphered](https://unciphered.com), bu işi kendi bünyesinde yapan ve Wired gibi yayınlarda yer almış şirketlerden biridir. Genel bir kripto kurtarma hizmeti sunar; Zcash özelinde bir araç değildir ve yaptığı iş için ücret alır. ZecHub hiçbir kurtarma şirketini desteklemez. Bu yolu seçerseniz resmî alan adını kendiniz doğrulayın ve size ilk mesaj atan herkesin dolandırıcı olduğunu varsayın.

Çalışan bir kurtarma ifadeniz veya harcama anahtarınız hâlâ varsa bunun yerine Zkool veya Argos gibi kendi bilgisayarınızda çalışan, kendi barındırdığınız bir kurtarma yoluyla başlayın.

## YWallet artık bakımı yapılmıyor

YWallet uzun süre bu sayfada önerilen kurtarma aracıydı ve eski birçok kılavuz hâlâ bu araca yönlendiriyor.

Geliştiricisi artık YWallet aracının Ironwood güncellemesinden beri Zcash desteği sunmadığını belirtiyor ve Zcash kullanıcılarını bakımı sürdürülen halefi **Zkool** aracına yönlendiriyor. Eski YWallet kurtarma ifadesi/anahtar materyallerini saklayın, ancak YWallet içinde yeni bir Zcash taşıma işlemi başlatmayın.

YWallet kaynaklı Zcash kurtarma materyalleriniz zaten varsa yukarıdaki desteklenen kurtarma ifadesi/anahtar yolunu kullanarak bunları Zkool içinde geri yükleyin.

## İlgili sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların bakımının sürdürüldüğü ve Ironwood hazırlık durumları, Argos dahil
- [Ironwood](/zcash-tech/ironwood) - yükseltmenin neleri değiştirdiği ve fonların neden taşındığı
- [Memolar](/using-zcash/memos) - şifrelenmiş memoların nasıl çalıştığı
- [Viewing Keys](/zcash-tech/viewing-keys) - harcama yetkisi olmadan salt okunur erişim
- [Hafif cüzdan düğümleri](/zcash-tech/lightwallet-nodes) - düğümlerin kullanabileceği herkese açık lightwalletd uç noktaları Argos
- [Argos kullanıcı kılavuzu](https://argos.sovright.com/guide.html) - Sovright tarafından sunulan resmi adım adım kılavuz
- [Naomi Brockwell'in kurtarma araçları hakkında](https://x.com/naomibrockwell/status/2079146521405333526) - Argos adım adım kılavuz ve profesyonel kurtarmaya dair bir not
