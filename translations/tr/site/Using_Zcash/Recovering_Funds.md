# Zcash Cüzdan Fonlarının Kurtarılması

> **NU7, 6 Kasım 2026'da (UTC), 3.543.405. blokta Mainnet'te etkinleştirildi.** Sürüm 4 işlemlerini ([ZIP 2003](https://zips.z.cash/zip-2003)) kullanılamaz hâle getirir ve Sprout fonları yalnızca sürüm 4 işlemlerinde harcanabildiğinden, eski Sprout havuzundan çıkış için kullanılan geçiş yolu artık çalışmıyor.
>
> **Sprout artık buzda donmuş durumda.** Mevcut araçlar, Sprout fonlarını artık Sapling, şeffaf adreslere veya başka bir hedefe taşıyamıyor. ZIP 2003, Sprout fonlarını yakmıyor ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakıyor; ancak şu anda böyle bir yöntem planlanmıyor. Sprout anahtarlarına sahipseniz onları güvende tutun.

Hangi kurtarma yolunun işe yaradığı, elinizde nelerin kaldığına ve fonların nerede bulunduğuna bağlıdır. Kurtarma ifadeleri, harcama anahtarları, görüntüleme anahtarları ve cüzdan dosyaları birbirinin yerine kullanılamaz. Bir kurtarma ifadesi birçok cüzdanın anahtarlarını türetebilir, ancak her eski anahtarın veya cüzdan dosyasının yerini tutmaz. Bir görüntüleme anahtarı korumalı etkinliği gösterebilir, ancak harcamaya izin vermez.

## Güvenlik ve sorumluluk

Kullanıcıların özel anahtarlarla işlem yapmanın risklerini anlaması ve bu anahtarları yetkisiz erişime karşı koruması çok önemlidir. Fonların güvenliği, kullanıcının özel anahtarlarını koruma sorumluluğuna bağlıdır. Kurtarma için doğru harcama yetkisine ve fonları tutan havuzda hâlen desteklenen bir yola sahip olmanız gerekir. Kurtarma malzemelerini gizli tutun ve kurtarma ifadelerinizi, harcama anahtarlarınızı veya cüzdan dosyalarınızı güvenmediğiniz kişilerle asla paylaşmayın.

## Elinizdekilerle başlayın

> **Başlamadan önce:** önce **neyi kurtardığınızı ve elinizde hangi kurtarma malzemelerinin kaldığını** belirleyin. Güncel bir cüzdan kurtarma ifadesi veya desteklenen Sprout olmayan bir harcama anahtarı için normal geri yükleme yeterli olabilir. Zecwallet Lite kurtarma ifadesi, eski bir `wallet.dat` veya bağımsız bir Sapling ya da Sprout harcama anahtarı gibi eski malzemeler için özel bir kurtarma yolu gerekebilir.
>
> Fonların **Sprout** havuzunda olduğunu düşünüyorsanız, kurtarma için zaman harcamadan önce harcama yetkinizin hâlâ bulunduğunu doğrulayın. `zc...` adresi veya görüntüleme malzemesi tek başına fonları taşımaya yetmez.
>
> **YWallet, Ironwood sonrasında Zcash desteği sunmuyor.** Desteklenen kurtarma ifadeleri ve anahtarlarla yapılan olağan, Sprout olmayan geri yüklemeler için **Zkool** kullanın. Zecwallet Lite kurtarma, eski cüzdan dosyaları ve bağımsız Sapling harcama anahtarları için **Argos** 2.0.0 veya sonraki bir sürümü kullanın. Sprout fonları NU7 tarihinden beri taşınamıyor (yukarıdaki nota bakın); Argos cüzdan dosyasındaki Sprout kayıtlarını hâlâ belirliyor, ancak artık bunları taramıyor veya harcamıyor.
>
> Aşağıdaki tabloyu, hatırladığınız kurtarma aracına göre değil, **gerçekte elinizde ne olduğuna** göre kullanın.

| Elinizde olan | Buradan başlayın |
| --- | --- |
| Güncel veya yakın zamanda bakımı yapılmış bir cüzdandan kurtarma ifadesi ya da desteklenen **Sprout olmayan harcama anahtarı**; eski YWallet Zcash malzemeleri de buna dâhildir | [Zkool](#fund-recovery-with-zkool) |
| Yalnızca bir **görüntüleme anahtarı** | Zkool, salt okunur erişim için desteklenen görüntüleme anahtarlarını içe aktarabilir; ancak görüntüleme anahtarı kurtarma sırasında harcama yapmaya izin vermez. İlgili kurtarma ifadesini veya harcama anahtarını bulun. |
| 24 kelimelik bir **Zecwallet Lite** kurtarma ifadesi | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Bir Zecwallet Lite veya zcashd `wallet.dat` ya da bağımsız bir Sapling harcama anahtarı | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026) veya sonraki bir sürümü kullanın: bu, NU7 sürümüdür ve Argos ekibi 1.6.1 ve önceki sürümleri kullananlardan yeni bir süpürme işleminden önce yükseltme yapmalarını istiyor. |
| Sprout malzemeleri (`wallet.dat` içinde bir `zc...` bakiyesi veya bir Sprout harcama anahtarı) | NU7 tarihinden beri hiçbir araç bunları taşıyamıyor; bu sayfanın başındaki nota bakın. Güvende tutun. [tam kılavuzundaki](/research/zec-pool-migration/view) eski sidecar yolu artık Mainnet'te çalışmıyor. |
| Çalışır durumda kurtarma ifadesi veya harcama anahtarı yok, ancak kilitli bir cihaz, unutulmuş parola ya da arızalı disk var | [Profesyonel kurtarma](#professional-recovery-when-you-do-not-have-the-seed). Çalışır durumdaki kurtarma ifadenizi veya harcama anahtarınızı, size kendiliğinden ulaşan birine asla göndermeyin. |

## Eski korumalı fonlar: Sprout, Sapling ve Orchard

Daha eski korumalı ZEC, kurtarma sürecinin bir parçası olarak taşınmayı gerektirebilir. İzlenecek yol, fonları şu anda hangi korumalı havuzun tuttuğuna bağlıdır.

### Hangi havuz için hangi yol

| Fonlarınızın bulunduğu yer | Geçiş yolu | Yapılması gereken |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (artık mümkün değil) | NU7 etkinleştiğinden beri (3.543.405. blok), Sprout fonları Mainnet'te taşınamıyor; yukarıdaki nota bakın. `wallet.dat` veya Sprout harcama anahtarınızı güvende tutun. Argos 2.0.0, Sprout tarama ve harcama desteğini kaldırdı; eski sidecar yolu, NU7 tarafından kullanılamaz hâle getirilen sürüm 4 işlemlerine bağlı. |
| **Sapling** | **Sapling → Ironwood** | Sprout kurtarma ortamı gerekmez. Belirli Sapling hesabınızı kurtarabilen veya bu hesaptan harcama yapabilen ve Ironwood işlemlerini oluşturabilen güncel bir cüzdan kullanın. Yalnızca Ironwood desteği, eski Sapling kurtarmanın desteklendiğini kanıtlamaz. |
| **Orchard** | **Orchard → Ironwood** | Orchard yalnızca çıkış için kullanılabilir. Uyumlu ve güncel bir cüzdanın yerleşik Orchard-Ironwood geçiş akışını kullanın. Bkz. [Kurtarılan fonlar ve Ironwood havuzu](#recovered-funds-and-the-ironwood-pool). |

### Beş soruluk karar akışı

1. **Sprout mı?** Tek başına bir kurtarma ifadesi, Sprout’e değil, daha sonraki Sapling/Orchard dönemi kurtarma yoluna işaret eder. Bir `zc...` adresi ya da geri yüklenen bir cüzdanda Sprout bakiye görünmesi, Sprout’e işaret eder.
2. **Hangi kurtarma materyallerine sahipsiniz?** `wallet.dat`, eski bilgisayarı veya datadir’i, bir `z_exportwallet` yedeğini ya da dışa aktarılmış bir Sprout harcama anahtarını arayın. Tek başına bir `zc...` adresi yeterli değildir.
3. **Argos mı, eski yan dosya mı?** Sprout için, NU7 nedeniyle ikisi de işe yaramaz: anahtarları saklayın ve burada durun. Şeffaf Sapling veya Orchard fonları için `wallet.dat` içinde bir Zecwallet Lite kurtarma ifadesi veya dosyası ya da bağımsız bir Sapling harcama anahtarı varsa, [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 veya sonraki bir sürümü kullanın.
4. **Zaten eşitlenmiş, budanmamış bir zcashd datadir’iniz var mı?** Bu yalnızca eski yan dosya yolu için önemlidir. Mevcut düğüm verilerini yalnızca düzgün kapattıktan sonra kopyalayın; aksi takdirde saha kılavuzu anlık görüntü veya sıfırdan başlatma seçeneklerini açıklar.
5. **Fonlar nereye ulaşıyor?** **Ironwood.** Tek bir doğrudan Sprout-Ironwood işlemi olmadığından, Sprout önce Sapling üzerinden geçer. Sapling noktasında durmayın.

### ZEC Havuzu Geçişi İçin Tam Kılavuz

Ayrıntılı kurtarma yolları, komutlar, ücretler, donanım gereksinimleri, gizlilikle ilgili konular, sorun giderme ve kaynak notlarını içeren kapsamlı geçiş başvuru kaynağı için kılavuzun tamamını okuyun.

**Sürüm 1.1 · 18 Eylül 2026'da güncellendi**

[Tam ZEC Havuzu Geçişi Kılavuzunu ZecHub](/research/zec-pool-migration/view) bölümünde okuyun

## Zkool ile Fon Kurtarma

[Zkool](https://github.com/hhanh00/zkool2/releases), aynı geliştiricinin YWallet ürününün güncel tutulan Zcash halefidir. Eski Sapling anahtarları dâhil olmak üzere şeffaf ve modern korumalı kurtarma yollarını destekler, ancak **Sprout desteklemez**.

Burada iki durum ele alınıyor:

1. Kurtarma ifadesi, özel anahtar veya görüntüleme anahtarı kullanarak **Hesap geri yükleme**
2. Yalnızca şeffaf adresleri desteklemiş bir cüzdandan **Fonları süpürme**

### 1) Hesap geri yükleme

1. [sürümler sayfasından](https://github.com/hhanh00/zkool2/releases) Zkool uygulamasını yükleyip açın
2. **Account Manager** (ana sayfa) ekranında, **New Account** ekranına geçmek için **+** düğmesine dokunun
3. Bu hesabı tanımlamak için bir **Account Name** girin
4. **Restore Account?** seçeneğini açın. Böylece anahtar ve başlangıç yüksekliği alanları görünür
5. Anahtarınızı **Key (Seed Phrase, Private Key, or Viewing Key)** alanına yapıştırın. Zkool, kurtarma ifadelerini, Sapling gizli anahtarlarını, şeffaf genişletilmiş anahtarları ve desteklenen görüntüleme anahtarlarını kabul eder. Görüntüleme anahtarı salt okunurdur ve harcama yapmaya izin vermez.
6. Eski bir hesap için **Birth Height** girin. Zkool bu yükseklikten önceki blokları taramaz; emin değilseniz cüzdanın ilk etkinliğinden daha önceki bir yükseklik seçin. Başlangıç yüksekliğini çok ileri bir noktaya ayarlarsanız gerçek işlemler görünmüyor sanılabilir.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hesabı kaydedin ve eşitleyin

### Başka bir cüzdandan gelen kurtarma ifadesini geri yükleme

Kurtarma ifadesi, ZIP 316 standardını izleyen bir cüzdandan geldiyse — ZODL (eski adıyla Zashi), Zingo veya zcashd dâhil — kaydetmeden önce **Advanced Options** seçeneğini açın ve **Use Internal Change** seçeneğini etkinleştirin.

ZIP 316, ayrı bir dahili/değişim adresi kullanır. Bu hesaplardan birini **Use Internal Change** seçeneğini etkinleştirmeden geri yüklemek, fonlar hâlâ mevcut olsa da para üstü çıktılarının görünmüyor sanılmasına yol açabilir.

**Advanced Options** altında iki alan daha bulunur:

- Yalnızca orijinal cüzdanda kullanıldıysa **Extra Passphrase (optional)**
- Orijinal cüzdanda tek kurtarma ifadesiyle birden fazla hesap tutulduysa **Account Index**. Fonlar başka bir dizinde olabilir

> **Bu iki alan yalnızca Key alanında geçerli bir kurtarma ifadesi varsa görünür.** Alan boşsa veya özel ya da görüntüleme anahtarı içeriyorsa Zkool yalnızca **Use Internal Change** ve **H/W Ledger** seçeneklerini gösterir. Önce kurtarma ifadesini yapıştırın, sonra Advanced Options bölümünü açın.

### 2) Yalnızca şeffaf adresleri destekleyen bir cüzdandan fonları süpürme

Eski cüzdan veya hesapta **yalnızca şeffaf ZEC** varsa önce hesabı geri yükleyin, kullanılan tüm şeffaf adresleri bulun ve fonları kontrolünüzdeki güncel bir korumalı hedefe taşıyın. Eski bir cüzdan markasının her zaman yalnızca şeffaf adresleri desteklediğini varsaymayın; bazı ürünler daha sonraki sürümlerde korumalı adres desteği ekledi.

1. Yukarıdaki adımları kullanarak hesabı geri yükleyin
2. Hesabı açın ve **Receive Funds** sayfasına gidin
3. Üst çubuktaki büyütece dokunun (**Find other transparent addresses**). Ledger ve Exodus gibi adresleri döndüren cüzdanlar tek bir kurtarma ifadesinden çok sayıda şeffaf adres üretir; bu özellik, fon tutan adresleri bulur
4. **Ardından hesabı sıfırlayıp eşitleyin.** Yeni bulunan adreslerdeki bakiyeler ancak sonraki taramada alınır; bu adımı atlarsanız süpürme hiçbir şey bulmamış gibi görünür
5. **Send** sayfasına gidin. Bakiyenin yanında üç simge düğmesi göreceksiniz. Üzerlerinde metin etiketi bulunmadığından adlarını görmek için imleci üzerlerine getirin veya basılı tutun:
   - **Shield One** (çizgili kalkan), her seferinde bir şeffaf adresteki fonları taşır
   - **Shield All** (dolu kalkan), tüm şeffaf adreslerdeki fonları tek seferde taşır
   - **Unshield All** (açık asma kilit), diğer yönde, şeffaf bir adrese taşır

> **Shield One daha gizli bir seçenektir.** Birden fazla adresi tek işlemde korumalı hâle getirmek, bu adresleri kamuya açık biçimde aynı kişiye bağlar. Zkool, Shield All işlemini başlatmadan önce bu konuda kendisi uyarır.

6. İşlemi gözden geçirip gönderin

Yalnızca şeffaf adresleri kabul eden bir borsaya para çekerken Unshield All kullanışlıdır. Korumalı hâle getirme düğmeleri yalnızca hesapta korumalı bir adres varsa, Unshield All ise yalnızca şeffaf bir adres varsa görünür.

## Zecwallet Lite ve Argos ile eski cüzdan kurtarma

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) artık bakımı yapılmayan ve deposu arşivlenmiş bir üründür. Kurtarma ifadesi türetme yöntemi, güncel cüzdanların kullandığı düzenden farklıdır; bu nedenle aynı ifadeyi modern bir cüzdana aktarmak, Zecwallet Lite ürününün ek türetilmiş adreslerinde tutulan fonları bulamayabilir. Sovright tarafından geliştirilen [Argos](https://argos.sovright.com), bu ve diğer eski kurtarma durumları için oluşturulmuş bir masaüstü kurtarma çalışma alanıdır.

Argos, Zecwallet Lite kurtarma ifadelerini ve cüzdan dosyalarını, zcashd `wallet.dat` ve bağımsız Sapling genişletilmiş harcama anahtarlarını okur; bunlardaki şeffaf, Sapling ve Orchard fonları kurtarır. 2.0.0 sürümünden beri Sprout havuzunu taramıyor veya bu havuzdan harcama yapmıyor: cüzdan dosyasında Sprout kayıtları varsa Argos bunları belirliyor, NU7 kısıtlamasını açıklıyor ve diğer anahtarları kurtarıyor. Argos, günlük kullanım için bir cüzdan değil, kurtarma aracıdır: kaynak malzemeleri yerel olarak inceleyin, tarayın, ardından fonları kontrolünüzdeki ve bakımı yapılan bir cüzdana süpürün.

Least Authority aracı [denetledi](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Kurtarma işlemi ücretsizdir. Süpürme sırasında Sovright için isteğe bağlı bağış seçeneği sunulabilir.

> **Kurtarma ifadenizi asla bir web sitesine yazmayın.** Argos sitesi yalnızca indirme sayfasıdır; [kullanıcı kılavuzu](https://argos.sovright.com/guide.html) da buradadır. Anahtarlar imzalı masaüstü uygulamasında kalır. Doğrulama, BIP-39 sağlama toplamı kullanılarak yerel olarak yapılır. Tarama başladığında kurtarma ifadesi alanı temizlenir. Fonlarınızı kurtarmaya yardım etmek için” o kurtarma ifadesini isteyen biri size mesaj atarsa sizi dolandırmaya çalışıyordur.

### Argos uygulamasını açmadan önce

1. Masaüstü uygulamasını [resmî Argos sitesinden](https://argos.sovright.com) veya [GitHub sürümler sayfasından](https://github.com/sovright/argos/releases) indirin. Yayımlandıkları zaman sağlama toplamlarını veya imzaları doğrulayın.
2. **Argos 2.0.0 veya sonraki bir sürümü** kullanın. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026), NU7 için konsensüs zamanlamasını günceller. Buna işlem dalı seçimi, sona erme ve korumalı işlem eylemi sınırları da dâhildir; ayrıca büyük süpürme işlemlerini partilere böler. 1.6.1 ve önceki sürümleri kullananlar yeni bir süpürme işleminden önce yükseltme yapmalıdır. Kurtarma işlemi eski bir sürümde yarıda kaldıysa orijinal cüzdanı ve eski kurtarma verilerini saklayın: güncelleme, eski imzalı işlemleri geçerli hâle getirmez. Kaydedilmiş işlem durumunu kontrol edin, ardından yeniden tarama yapın ve tekrar süpürmeden önce öneriyi gözden geçirin.
3. Güvendiğiniz bir bilgisayarda çalışın. Tam disk şifrelemesi kullanmanız önerilir. Kurtarma ifadesi, parola veya harcama anahtarı görünür durumdayken ekranınızı paylaşmayın.
4. Kontrolünüzdeki ve bakımı yapılan bir cüzdandan, örneğin [ZODL](https://zodl.com/), bir Birleşik Adres hazırlayın. Argos uygulamasına yapıştırmadan önce adresi bu cüzdanda doğrulayın.

### Kurtarma ifadesiyle kurtarma

1. Argos uygulamasını açın ve **I have my 24-word seed phrase** seçeneğini seçin. Kurtarma ifadesiyle kurtarma için cüzdan dosyası gerekmez.
2. Kurtarma ifadesini yapıştırın ve **Validate seed** düğmesine tıklayın. Kurtarma ifadesinin geçerli olduğu söylenirse devam edin.
3. Bir **doğum bloğu yüksekliği** veya cüzdanın oluşturulduğu tarihe ilişkin en yakın tahmini girin. Daha eski bir yükseklik daha yavaş olur, ancak tahmin ederken çok ileri bir yükseklik seçmekten daha güvenlidir.
4. Sunucu kontrollerinde mevcut sunucu ön ayarını kullanın veya lightwalletd URL'lerini girin. Virgülle ayrılmış URL'ler sırayla denenir. Herkese açık örnekler:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Hedef Birleşik Adresi yapıştırın.
6. **start scan** düğmesine tıklayın. Bu işlem, doğum bloğu yüksekliğine bağlı olarak dakikalar veya günler sürebilir. Aynı çalışma alanını kapatıp yeniden açabilirsiniz; tarama kaldığı yerden devam eder.
7. Tarama tamamlandığında bakiyeleri, tahmini ücreti ve hedefi gözden geçirin, ardından **sweep** düğmesine tıklayın.

Bir süpürme işlemini ağa yayınlamak geri alınamaz. İlgili her havuz süpürülene ve hedef cüzdanda beklenen fonlar görünene kadar orijinal cüzdan dosyasını saklayın. Kurtarma tamamlandıktan sonra eski gizli bilgileri yeni etkinliklerde kullanmayı sürdürmek yerine kullanımdan kaldırın.

### Cüzdan dosyaları ve bağımsız anahtarlar

Karşılama ekranındaki **I have a wallet file** seçeneği, bir Zecwallet Lite dosyasını, bir zcashd `wallet.dat` veya bağımsız Sapling genişletilmiş harcama anahtarlarını kapsar. Bağımsız Sprout harcama anahtarları artık süpürülemez ([Sprout notlarına](#sprout-notes) bakın).

Argos, cüzdan dosyalarını değiştirmeden okur. Cüzdan şifreliyse istendiğinde parolayı girin; parola bellekte kullanılır ve diske yazılmaz. Taramayı başlatmadan önce şeffaf, Sapling ve Sprout anahtar sayılarını gözden geçirin.

Görüntüleme anahtarları, harcamaya izin vermedikleri için süpürme işleminde kabul edilmez.

### Sprout havuzu notları

Argos 1.x sürümü Sprout havuzundaki notları tarayıp Sapling havuzuna süpürebiliyordu. NU7 sürümü, Sprout fonlarını harcayabilen tek biçim olan sürüm 4 işlemlerini kullanılamaz hâle getiriyor; bu nedenle [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) sürümü Sprout havuzunu tarama ve bu havuzdan harcama desteğini kaldırdı. Cüzdan içe aktarma işlemi, desteklenen anahtarları kurtarırken Sprout kayıtlarını hâlâ belirliyor ve kısıtlamayı açıklıyor.

Sprout fonlarınız varsa `wallet.dat` kurtarma ifadesini, Sprout harcama anahtarını ve eski bir Argos aracının yazdığı, harcama yetkisi sağlayabilecek kontrol noktalarını saklayın. ZIP 2003, Sprout fonlarını yakmıyor ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakıyor; ancak böyle bir yöntem planlanmıyor.

## Kurtarılan fonlar ve Ironwood havuzu

28 Temmuz 2026'da etkinleşen Ironwood (NU6.3) yükseltmesinden bu yana Orchard havuzu yalnızca harcama yapılabilir durumda. Havuzuna yeni değer giremez ve mevcut değer turnikeden geçerek Ironwood'ye aktarılır.

Kurtardığınız fonlar Orchard içindeyse, **güncel bir cüzdanın yerleşik taşıma akışını** kullanarak Ironwood'ye aktarın. Orchard, NU6.3 sonrasında yalnızca çıkış için kullanılabilir.

Zkool 6.37.0, 12 Kasım 2026 itibarıyla günceldir ve Ironwood'yi destekler. 6.35.0 veya sonraki bir sürümü kullanın: daha eski derlemeler NU7'ün Mainnet etkinleştirme yüksekliğini (3.543.405. blok) bilmez; bu nedenle işlem oluştururken NU7 öncesi kuralları kullanır ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Gizliliğe odaklanan bu taşıma tasarımı, ZIP 318 uyumluluğu iddiasıyla aynı şey değildir. Güncel diğer cüzdanlar, ZIP 318 tarzı aşamalı taşıma kullanabilir. Elle bir miktar veya takvim belirlemek yerine, yüklü cüzdanınızın güncel taşıma ekranındaki talimatları ve sürüm notlarını izleyin.

Aşamalı taşıma birden fazla işlem gerektirebilir; bu nedenle toplam ücret tek seferlik bir aktarımdan daha yüksek olabilir.

> **Taşıma miktarları herkese açıktır.** Değer turnikeden geçerken, gönderen ve alıcı korumalı kalmaya devam etse de miktar ve blok yüksekliği Zincir üzerinde görünür. Gizlilik önemliyse cüzdanın yerleşik özel/aşamalı taşıma politikasını kullanın ve uygun olduğunda Tor gibi ağ düzeyinde gizlilik veya başka bir güvenilir gizlilik katmanından yararlanın. Ağ gizliliği IP bağlantınızı gizleyebilir; herkese açık geçiş miktarını gizlemez.

## ZExCavator ile Derin Kurtarma

[ZExCavator](https://github.com/zingolabs/zexcavator), şu anda Zecwallet Lite cüzdan dosyalarına ve cüzdan biçimi taşımasına odaklanan, **geliştirme aşamasındaki** bir Zingo Labs kurtarma projesidir. README dosyası, daha kapsamlı ZeWIF desteği geliştirilmeye devam ederken fon kurtarmak isteyen kullanıcılara şu anda **Zingolib** dışa aktarma seçeneğini öneriyor.

Bunu varsayılan kurtarma yolu yerine ileri düzey ve uç durumlara yönelik bir araç olarak değerlendirin. Sıradan Zecwallet Lite kurtarma ifadeleri, cüzdan dosyaları, zcashd `wallet.dat` ve desteklenen bağımsız harcama anahtarları için önce Argos'ı deneyin. ZExCavator ile kurtardığınız her şeyi kullanmadan önce bakımı sürdürülen bir cüzdanda doğrulayın.

## Kurtarma ifadeniz yoksa profesyonel kurtarma

Kurtarma ifadesi veya anahtar kaybolduysa, kendi barındırdığınız bir geri yükleme işlemini başlatamazsınız. Bu durumda olan bazı kişiler unutulan parolalar, donanım arızaları veya okunamayan diskler için profesyonel kurtarma şirketlerinden hizmet alıyor.

Bu yol, hâlâ elinizde olan bir kurtarma ifadesini geri yüklemekle aynı şey değildir. Çalışan kurtarma ifadenizi sizin için “”kurtarmayı”” teklif eden hiç kimseye vermeyin. Bu hizmetin dolandırıcılık amaçlı biçimi yaygındır.

[Unciphered](https://unciphered.com), bu işi kendi bünyesinde yapan ve Wired gibi yayınlarda yer almış şirketlerden biridir. Genel bir kripto kurtarma hizmeti sunar; Zcash'e özel bir araç değildir ve hizmeti ücretlidir. ZecHub herhangi bir kurtarma şirketini desteklemez. Bu yolu seçerseniz resmî alan adını kendiniz doğrulayın ve size önce doğrudan mesaj atan herkesi dolandırıcı kabul edin.

Çalışan bir kurtarma ifadeniz veya harcama anahtarınız hâlâ varsa bunun yerine kendi makinenizde Zkool ya da Argos gibi kendi barındırdığınız bir kurtarma yoluyla başlayın.

## YWallet artık bakımı sürdürülen bir araç değildir

YWallet uzun süre bu sayfada önerilen kurtarma aracıydı ve eski birçok kılavuz hâlâ ona yönlendiriyor.

Aracın geliştiricisi artık YWallet'in Ironwood güncellemesinden bu yana Zcash desteği sunmadığını belirtiyor ve Zcash kullanıcılarını bakımı sürdürülen devam aracı **Zkool**'e yönlendiriyor. Eski YWallet kurtarma ifadesi/anahtar verilerini saklayın, ancak YWallet içinde yeni bir Zcash taşıması başlatmayın.

YWallet'dan kalma Zcash kurtarma verileriniz zaten varsa, yukarıdaki desteklenen kurtarma ifadesi/anahtar yolunu kullanarak Zkool içinde geri yükleyin.

## İlgili sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların bakımı yapılıyor ve Ironwood hazır olma durumu; Argos dahil
- [Ironwood](/zcash-tech/ironwood) - yükseltmenin neleri değiştirdiği ve fonların neden taşındığı
- [Memolar](/using-zcash/memos) - şifrelenmiş memolar nasıl çalışır
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama yetkisi olmadan salt okunur erişim
- [Işık cüzdanı düğümleri](/zcash-tech/lightwallet-nodes) - Argos tarafından kullanılabilen herkese açık lightwalletd uç noktaları
- [Argos kullanıcı kılavuzu](https://argos.sovright.com/guide.html) - Sovright tarafından hazırlanan resmî rehber
- [Naomi Brockwell’in kurtarma araçları hakkındaki anlatımı](https://x.com/naomibrockwell/status/2079146521405333526) - Argos anlatımı ve profesyonel kurtarma üzerine bir not
