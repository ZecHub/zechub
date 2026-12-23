# Zcash Cüzdan Fonlarını Kurtarma

> **NU7 6 Kasım 2026'da (UTC), 3.543.405 numaralı blokta Mainnet'te etkinleştirildi.** 4. sürüm işlemlerini ([ZIP 2003](https://zips.z.cash/zip-2003)) engeller ve Sprout fonları yalnızca 4. sürüm işlemlerinde harcanabildiğinden, eski Sprout havuzundan çıkış için kullanılan geçiş yolu artık çalışmıyor.
>
> **Sprout artık buz içinde donmuş durumda.** Mevcut araçlar artık Sprout fonlarını Sapling, şeffaf adreslere veya başka herhangi bir hedefe taşıyamıyor. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakır; ancak şu anda böyle bir yöntem planlanmıyor. Sprout anahtarlarına sahipseniz onları güvende tutun.

Hangi kurtarma yolunun işe yarayacağı, hâlâ neleriniz olduğuna ve fonların nerede bulunduğuna bağlıdır. Kurtarma ifadeleri, harcama anahtarları, görüntüleme anahtarları ve cüzdan dosyaları birbirinin yerine kullanılamaz. Bir kurtarma ifadesi birçok cüzdan için cüzdan anahtarları türetebilir, ancak her eski anahtarın veya cüzdan dosyasının yerini tutmaz. Bir görüntüleme anahtarı korumalı etkinliği gösterebilir, ancak harcamaya yetki veremez.

## Güvenlik ve sorumluluk

Kullanıcıların özel anahtarlarla ilgili riskleri anlaması ve bu anahtarları yetkisiz erişime karşı koruması çok önemlidir. Fonların güvenliği, kullanıcıların özel anahtarlarını koruma sorumluluğunu yerine getirmesine bağlıdır. Kurtarma için doğru harcama yetkisine ve fonların bulunduğu havuz için şu anda desteklenen bir yola sahip olmanız gerekir. Kurtarma materyallerinizi gizli tutun ve kurtarma ifadelerini, harcama anahtarlarını veya cüzdan dosyalarını güvenmediğiniz kişilerle asla paylaşmayın.

## Sahip olduklarınızla başlayın

> **Başlamadan önce:** Öncelikle **neyi kurtardığınızı ve elinizde hâlâ hangi kurtarma materyallerinin bulunduğunu** belirleyin. Güncel bir cüzdanın kurtarma ifadesi veya desteklenen Sprout dışı harcama anahtarı için olağan bir geri yükleme yeterli olabilir. Zecwallet Lite kurtarma ifadesi, eski bir `wallet.dat` ya da bağımsız bir Sapling veya Sprout harcama anahtarı gibi eski materyaller için özel bir kurtarma yolu gerekebilir.
>
> Fonların **Sprout** içinde olduğunu düşünüyorsanız, kurtarma için zaman harcamaya başlamadan önce hâlâ harcama yetkiniz olduğunu doğrulayın. `zc...` adresi veya görüntüleme materyali tek başına fonları taşımaya yetmez.
>
> **YWallet, Ironwood sonrasında Zcash desteğini artık sunmuyor.** Desteklenen kurtarma ifadeleri ve anahtarlardan olağan, Sprout dışı geri yüklemeler için **Zkool** kullanın. Zecwallet Lite kurtarma, eski cüzdan dosyaları ve bağımsız Sapling harcama anahtarları için 2.0.0 veya sonraki sürümdeki **Argos** uygulamasını kullanın. Sprout fonları NU7 tarihinden beri taşınamıyor (yukarıdaki nota bakın); Argos cüzdan dosyasındaki Sprout kayıtlarını hâlâ tanıyor, ancak artık bunları taramıyor veya harcamıyor.
>
> Aşağıdaki tabloyu, hatırladığınız kurtarma aracına göre değil, **gerçekte sahip olduklarınıza** göre kullanın.

| Sahip olduklarınız | Buradan başlayın |
| --- | --- |
| Güncel veya yakın zamanda bakımı yapılmış bir cüzdandan kurtarma ifadesi ya da desteklenen **Sprout dışı harcama anahtarı**; buna eski YWallet Zcash materyalleri de dahildir | [Zkool](#fund-recovery-with-zkool) |
| Yalnızca bir **görüntüleme anahtarı** | Zkool, salt okunur erişim için desteklenen görüntüleme anahtarlarını içe aktarabilir; ancak görüntüleme anahtarı kurtarma amacıyla harcama yapmaya yetki veremez. Karşılık gelen kurtarma ifadesini veya harcama anahtarını bulun. |
| 24 kelimelik bir **Zecwallet Lite** kurtarma ifadesi | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Bir Zecwallet Lite veya zcashd `wallet.dat` ya da bağımsız bir Sapling harcama anahtarı | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026) veya sonraki sürümü kullanın: Bu, NU7 sürümüdür ve Argos ekibi, 1.6.1 ve önceki sürümlerin kullanıcılarından yeni bir süpürme işlemine başlamadan önce yükseltme yapmalarını istiyor. |
| Sprout materyali (bir `wallet.dat` içindeki `zc...` bakiyesi veya bir Sprout harcama anahtarı) | NU7 tarihinden beri hiçbir araç bunları taşıyamıyor; bu sayfanın üst kısmındaki nota bakın. Güvende tutun. [tam kılavuz](/research/zec-pool-migration/view) içindeki eski yardımcı süreç yolu artık Mainnet'te çalışmıyor. |
| Çalışan bir kurtarma ifadesi veya harcama anahtarı yok, ancak kilitli bir cihaz, unutulmuş parola ya da arızalı disk var | [Profesyonel kurtarma](#professional-recovery-when-you-do-not-have-the-seed). Çalışan bir kurtarma ifadesini veya harcama anahtarını, sizden habersizce iletişime geçen birine asla göndermeyin. |

## Eski korumalı fonlar: Sprout, Sapling ve Orchard

Eski korumalı ZEC, kurtarma kapsamında taşınmayı gerektirebilir. İzlenecek yol, fonların şu anda hangi korumalı havuzda bulunduğuna bağlıdır.

### Hangi havuz için hangi yol

| Fonlarınızın bulunduğu yer | Geçiş yolu | Yapmanız gereken |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (artık mümkün değil) | NU7 etkinleştirildiğinden (3.543.405 numaralı blok), Sprout fonları Mainnet'te taşınamıyor; yukarıdaki nota bakın. `wallet.dat` veya Sprout harcama anahtarınızı güvende tutun. Argos 2.0.0, Sprout taramasını ve harcamasını kaldırdı; eski yardımcı süreç yolu ise NU7 tarafından engellenen 4. sürüm işlemlerine bağlı. |
| **Sapling** | **Sapling → Ironwood** | Sprout kurtarma ortamı gerekmez. Kendi Sapling hesabınızı kurtarabilen veya o hesaptan harcama yapabilen ve Ironwood işlemleri oluşturabilen güncel bir cüzdan kullanın. Yalnızca Ironwood desteğinin bulunması, eski Sapling kurtarma desteğinin bulunduğunu kanıtlamaz. |
| **Orchard** | **Orchard → Ironwood** | Orchard yalnızca çıkış içindir. Uyumlu ve güncel bir cüzdanın yerleşik Orchard-Ironwood geçiş akışını kullanın. Bkz. [Kurtarılan fonlar ve Ironwood havuzu](#recovered-funds-and-the-ironwood-pool). |

### Beş soruluk karar akışı

1. **Sprout mı?** Yalnızca bir kurtarma ifadesine sahip olmak, daha sonraki Sapling/Orchard dönemine ait bir kurtarma yolunu gösterir; Sprout yolunu değil. `zc...` adresi veya geri yüklenen bir cüzdanda görünen Sprout bakiyesi, Sprout olduğunu gösterir.
2. **Hangi kurtarma materyallerine sahipsiniz?** `wallet.dat`, eski bilgisayarı veya veri dizinini, bir `z_exportwallet` yedeğini ya da dışa aktarılmış bir Sprout harcama anahtarını arayın. Tek başına bir `zc...` adresi yeterli değildir.
3. **Argos mı, eski yardımcı süreç mi?** Sprout için NU7 tarihinden beri ikisi de işe yaramıyor: Anahtarları saklayın ve burada durun. Şeffaf fonlar için, bir `wallet.dat` içindeki Sapling veya Orchard, bir Zecwallet Lite kurtarma ifadesi ya da dosyası veya bağımsız bir Sapling harcama anahtarı söz konusuysa, [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 veya sonraki sürümü kullanın.
4. **Zaten eşitlenmiş, budanmamış bir zcashd veri dizininiz var mı?** Bu yalnızca eski yardımcı süreç yolu için önemlidir. Mevcut düğüm verilerini yalnızca temiz bir kapatmanın ardından kopyalayın; aksi halde anlık görüntü ve sıfırdan kurulum seçenekleri için tam kılavuza bakın.
5. **Fonlar nereye aktarılacak?** **Ironwood.** Tek bir doğrudan Sprout-Ironwood işlemi bulunmadığından Sprout önce Sapling üzerinden geçer. Sapling aşamasında durmayın.

### Tam ZEC Havuz Geçiş Kılavuzu

Ayrıntılı kurtarma yolları, komutlar, ücretler, donanım gereksinimleri, gizlilikle ilgili hususlar, sorun giderme ve kaynak notları da dahil olmak üzere geçişle ilgili kapsamlı başvuru için tam kılavuzu okuyun.

**Sürüm 1.1 · 18 Eylül 2026'da güncellendi**

[ZecHub](/research/zec-pool-migration/view) içinde tam ZEC Havuz Geçiş Kılavuzu'nu okuyun

## Zkool ile Fon Kurtarma

[Zkool](https://github.com/hhanh00/zkool2/releases), aynı geliştiricinin YWallet ürününün bakımı sürdürülen Zcash halefidir. Eski Sapling anahtarları da dahil olmak üzere şeffaf ve modern korumalı kurtarma yollarını destekler, ancak **Sprout desteklemez**.

Burada iki durum ele alınmaktadır:

1. Bir kurtarma ifadesinden, özel anahtardan veya görüntüleme anahtarından **hesap geri yükleme**
2. Yalnızca şeffaf adresleri desteklemiş bir cüzdandan **fonları süpürme**

### 1) Hesap Geri Yükleme

1. [sürümler sayfasından](https://github.com/hhanh00/zkool2/releases) Zkool uygulamasını yükleyip açın
2. **Hesap Yöneticisi** ekranında (ana sayfada), **Yeni Hesap** ekranına gitmek için **+** düğmesine dokunun
3. Bu hesabı tanımlamak için bir **Hesap Adı** girin
4. **Hesabı Geri Yükle?** seçeneğini etkinleştirin. Böylece anahtar ve başlangıç yüksekliği alanları açılır
5. Anahtarınızı **Anahtar (Kurtarma İfadesi, Özel Anahtar veya Viewing Key)** alanına yapıştırın. Zkool, kurtarma ifadelerini, Sapling gizli anahtarlarını, şeffaf genişletilmiş anahtarları ve desteklenen görüntüleme anahtarlarını kabul eder. Görüntüleme anahtarı salt okunurdur ve harcamaya yetki veremez.
6. Eski bir hesap için **Başlangıç Yüksekliği** girin. Zkool bu yükseklikten önceki blokları taramaz; emin değilseniz cüzdanın ilk etkinliğinden daha eski bir yükseklik seçin. Başlangıç yüksekliğini gereğinden ileri bir tarihe ayarlamak, mevcut işlemlerin eksik görünmesine yol açabilir.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hesabı kaydedin, ardından eşitleyin

### Başka bir cüzdandaki kurtarma ifadesini geri yükleme

Kurtarma ifadesi ZIP 316'yı izleyen bir cüzdandan geldiyse — ZODL (eski adıyla Zashi), Zingo veya zcashd dahil — **Gelişmiş Seçenekler**'i açın ve kaydetmeden önce **Dahili Para Üstü Adresini Kullan** seçeneğini etkinleştirin.

ZIP 316, ayrı bir dahili/para üstü adresi kullanır. Bu hesaplardan birini **Dahili Para Üstü Adresini Kullan** seçeneğini etkinleştirmeden geri yüklemek, fonlar hâlâ mevcut olsa bile para üstü çıktıların eksik görünmesine yol açabilir.

**Gelişmiş Seçenekler** altında iki alan daha bulunur:

- **Ek Parola (isteğe bağlı)**, yalnızca ilk cüzdanda kullanıldıysa
- **Hesap Dizini**, ilk cüzdanda tek bir kurtarma ifadesiyle birden fazla hesap tutulduysa. Fonlar farklı bir dizinde olabilir

> **Bu iki seçenek yalnızca Anahtar alanında geçerli bir kurtarma ifadesi olduğunda görünür.** Alan boşsa veya özel ya da görüntüleme anahtarı içeriyorsa, Zkool yalnızca **Dahili Para Üstü Adresini Kullan** ve **H/W Ledger** seçeneklerini gösterir. Önce kurtarma ifadesini yapıştırın, ardından Gelişmiş Seçenekler'i açın.

### 2) Yalnızca Şeffaf Adresleri Destekleyen Bir Cüzdandan Fonları Süpürme

Eski cüzdan veya hesapta yalnızca **şeffaf ZEC** varsa, önce hesabı geri yükleyin, kullanılmış tüm şeffaf adresleri bulun, ardından fonları kontrolünüzdeki güncel bir korumalı hedefe taşıyın. Eski bir cüzdan markasının her zaman yalnızca şeffaf adresleri desteklediğini varsaymayın; bazı ürünler daha sonraki sürümlerde korumalı destek ekledi.

1. Yukarıdaki adımları kullanarak hesabı geri yükleyin
2. Hesabı açın ve **Fon Al** sayfasına gidin
3. Üst çubuktaki büyütece (**Diğer şeffaf adresleri bul**) dokunun. Ledger ve Exodus gibi adresleri döndüren cüzdanlar, tek bir kurtarma ifadesinden birçok şeffaf adres üretir; bu özellik de fon bulunan adresleri bulur
4. **Ardından hesabı sıfırlayıp eşitleyin.** Yeni bulunan adreslerin bakiyeleri ancak sonraki taramada görünür; bu adımı atlarsanız süpürme işleminde hiçbir şey bulunmamış gibi görünür
5. **Gönder** sayfasına gidin. Bakiyenin yanında üç simge düğmesi göreceksiniz. Bunların metin etiketi yoktur; adlarını görmek için üzerine gelin veya uzun basın:
   - **Birini Koru** (çizgili kalkan) her seferinde tek bir şeffaf adresteki fonları taşır
   - **Tümünü Koru** (dolu kalkan) tüm şeffaf adreslerdeki fonları tek seferde taşır
   - **Tümünü Şeffaflaştır** (açık asma kilit) fonları şeffaf bir adrese taşır

> **Birini Koru, gizlilik açısından daha iyi bir seçenektir.** Birden fazla adresi tek işlemde korumalı havuza aktarmak, bu adreslerin aynı kişiye ait olduğunu herkese açık biçimde ilişkilendirir. Zkool, Tümünü Koru'yu çalıştırmadan önce bu konuda kendisi de uyarır.

6. İşlemi gözden geçirip gönderin

Tümünü Şeffaflaştır, yalnızca şeffaf adres kabul eden bir borsaya para çekerken kullanışlıdır. Korumalı havuza aktarma düğmeleri yalnızca hesapta korumalı bir adres varsa, Tümünü Şeffaflaştır düğmesi ise yalnızca şeffaf bir adres varsa görünür.

## Zecwallet Lite ve Argos ile eski cüzdan kurtarma

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) uygulamasının bakımı artık yapılmıyor ve deposu arşivlendi. Bu uygulamanın kurtarma ifadesi türetme yöntemi, güncel cüzdanlarda kullanılan düzenden farklıdır. Bu nedenle aynı ifadeyi modern bir cüzdana aktarmak, Zecwallet Lite'in türetilmiş ek adreslerinde tutulan fonları bulamayabilir. Sovright tarafından geliştirilen [Argos](https://argos.sovright.com), bu ve diğer eski kurtarma durumları için oluşturulmuş bir masaüstü kurtarma çalışma alanıdır.

Argos, Zecwallet Lite kurtarma ifadelerini ve cüzdan dosyalarını, zcashd `wallet.dat` öğelerini ve bağımsız Sapling genişletilmiş harcama anahtarlarını okur; bunlardaki şeffaf, Sapling ve Orchard fonları kurtarır. 2.0.0 sürümünden beri Sprout taraması veya harcaması yapmıyor: Bir cüzdan dosyasında Sprout kayıtları bulunduğunda Argos bunları tanıyor, NU7 kısıtlamasını açıklıyor ve diğer anahtarları kurtarıyor. Argos, günlük kullanım için bir cüzdan değil, kurtarma aracıdır: Kaynak materyali yerel olarak inceleyin, tarayın ve ardından fonları kontrolünüzdeki, bakımı sürdürülen bir cüzdana süpürün.

Least Authority, aracı [denetledi](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Kurtarma işlemi ücretsizdir. Süpürme sırasında Sovright için isteğe bağlı bir bağış seçeneği görünebilir.

> **Kurtarma ifadesini asla bir web sitesine yazmayın.** Argos sitesi yalnızca indirme sayfasını ve [kullanıcı kılavuzunu](https://argos.sovright.com/guide.html) sunar. Anahtarlar imzalı masaüstü uygulamasında kalır. Doğrulama, BIP-39 sağlama toplamına göre yerel olarak yapılır. Tarama başladığında kurtarma ifadesi alanı temizlenir. “Fonlarınızı kurtarmanıza yardımcı olmak için” bu kurtarma ifadesini isteyen herkes sizi dolandırmaya çalışıyordur.

### Argos uygulamasını açmadan önce

1. Masaüstü uygulamasını [resmî Argos sitesinden](https://argos.sovright.com) veya [GitHub sürümler sayfasından](https://github.com/sovright/argos/releases) indirin. Sağlama toplamları veya imzaları yayımlandığında doğrulayın.
2. **Argos 2.0.0 veya sonraki sürümünü** kullanın. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026), NU7 için işlem dallarının seçimi, sona erme ve korumalı işlem sınırları dahil olmak üzere konsensüs takvimini günceller ve büyük süpürme işlemlerini gruplara ayırır. 1.6.1 ve önceki sürümlerin kullanıcıları, yeni bir süpürme işlemine başlamadan önce sürümü yükseltmelidir. Eski bir sürümde kurtarma işlemi kesintiye uğradıysa özgün cüzdanı ve eski kurtarma verilerini saklayın: Sürümü güncellemek, eski imzalı işlemleri geçerli kılmaz. Kaydedilmiş işlem durumunu kontrol edin, ardından süpürmeye yeniden başlamadan önce yeni bir tarama yapıp öneriyi gözden geçirin.
3. Güvendiğiniz bir bilgisayarda çalışın. Tam disk şifrelemesini tercih edin. Kurtarma ifadesi, parola veya harcama anahtarı görünür durumdayken ekranınızı paylaşmayın.
4. Kontrolünüzdeki, bakımı sürdürülen bir cüzdandan [ZODL](https://zodl.com/) gibi bir Birleşik Adresi hazır bulundurun. Adresi Argos içine yapıştırmadan önce o cüzdanda doğrulayın.

### Kurtarma ifadesini kullanarak kurtarma

1. Argos uygulamasını açın ve **24 kelimelik kurtarma ifadem var** seçeneğini belirleyin. Kurtarma ifadesiyle kurtarma için cüzdan dosyası gerekmez.
2. İfadeyi yapıştırıp **Kurtarma ifadesini doğrula** seçeneğine tıklayın. İfade geçerliyse devam edin.
3. [**doğum bloğu yüksekliğini**](../using-zcash/wallet-birthday-height) veya cüzdanın oluşturulduğu zamana ilişkin en yakın tahmini girin. Daha eski bir yükseklik, geç bir tahminde bulunmaktan daha yavaştır ama daha güvenlidir.
4. Sunucu ayarlarında mevcut sunucu ön ayarını kullanın veya lightwalletd URL'leri girin. Virgülle ayrılmış URL'ler sırayla denenir. Herkese açık örnekler:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Birleşik Adres'i yapıştırın.
6. **Taramayı başlat** seçeneğine tıklayın. Bu işlem, doğum bloğu yüksekliğine bağlı olarak dakikalar veya günler sürebilir. Aynı çalışma alanından çıkıp yeniden açabilirsiniz; tarama kaldığı yerden devam eder.
7. Tarama tamamlandığında bakiyeleri, tahmini ücreti ve hedefi gözden geçirip **süpür** seçeneğine tıklayın.

Süpürme işlemini ağa yayınlamak geri alınamaz. İlgili tüm havuzlardaki fonlar süpürülüp hedef cüzdanda beklenen tutar görünene kadar özgün cüzdan dosyasını saklayın. Kurtarma tamamlandığında eski gizli bilgileri, yeni işlemler için kullanmaya devam etmek yerine kullanımdan kaldırın.

### Cüzdan dosyaları ve bağımsız anahtarlar

Karşılama ekranındaki **Cüzdan dosyam var** seçeneği; bir Zecwallet Lite dosyasını, bir zcashd `wallet.dat` öğesini veya bağımsız Sapling genişletilmiş harcama anahtarlarını kapsar. Bağımsız Sprout harcama anahtarları artık süpürülemez (bkz. [Sprout notları](#sprout-notes)).

Argos, cüzdan dosyalarını değiştirmeden okur. Cüzdan şifreliyse istendiğinde parolayı girin; bu parola bellekte kullanılır ve diske yazılmaz. Taramaya başlamadan önce şeffaf, Sapling ve Sprout anahtarlarının sayılarını gözden geçirin.

Görüntüleme anahtarları harcamaya yetki veremediğinden süpürme için kabul edilmez.

### Sprout notları

Argos 1.x, Sprout notlarını tarayabiliyor ve bunları Sapling içine süpürebiliyordu. NU7, Sprout fonlarını harcayabilen tek biçim olan 4. sürüm işlemlerini engellediğinden, [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0), Sprout taramasını ve harcamasını kaldırdı. Cüzdan içe aktarma işlemi, desteklenen anahtarları kurtarırken Sprout kayıtlarını tanımaya ve kısıtlamayı açıklamaya devam eder.

Sprout fonlarına sahipseniz `wallet.dat`, Sprout harcama anahtarını ve eski bir Argos tarafından yazılmış, harcama yetkisi veren tüm kontrol noktalarını saklayın. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakır; ancak şu anda böyle bir yöntem planlanmıyor.

## Kurtarılan fonlar ve Ironwood havuzu

Ironwood (NU6.3) yükseltmesi 28 Temmuz 2026'da etkinleştirildiğinden beri Orchard havuzu yalnızca harcama amaçlıdır. Havuzuna yeni değer giremez ve mevcut değer turnike üzerinden Ironwood'ye çıkar.

Kurtardığınız fonlar Orchard içindeyse, **güncel bir cüzdanın yerleşik taşıma akışını** kullanarak Ironwood'e aktarın. Orchard, NU6.3'ten sonra yalnızca çıkış amaçlıdır.

Zkool 6.37.0, 12 Kasım 2026 itibarıyla günceldir ve Ironwood'ü destekler. 6.35.0 veya daha yeni bir sürüm kullanın: Daha eski sürümler NU7'in Mainnet etkinleştirme yüksekliğini (3.543.405. blok) bilmez; bu nedenle işlem oluştururken NU7 öncesi kuralları ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)) kullanırlar. Taşıma tasarımı gizlilik odaklıdır, ancak ZIP 318 uyumluluğunu sağlamakla aynı şey değildir. Diğer güncel cüzdanlar, ZIP 318 tarzı aşamalı taşıma kullanabilir. Elle bir miktar veya takvim belirlemek yerine, yüklü cüzdanınızın güncel taşıma ekranındaki talimatları ve sürüm notlarını izleyin.

Aşamalı taşıma birden fazla işlem gerektirebilir; bu nedenle toplam ücret, tek seferlik bir aktarımdan daha yüksek olabilir.

> **Taşıma miktarları herkese açıktır.** Değer turnikeden geçtiğinde, gönderen ve alıcı korumalı kalmasına rağmen miktar ve blok yüksekliği zincir üzerinde görünür. Gizlilik önemliyse cüzdanın yerleşik özel/aşamalı taşıma politikasını kullanın; uygun durumlarda Tor gibi ağ düzeyinde gizlilik veya güvenilir başka bir gizlilik katmanı kullanın. Ağ gizliliği IP bağlantınızı gizleyebilir; herkese açık geçiş miktarını gizlemez.

## ZExCavator ile Derin Kurtarma

[ZExCavator](https://github.com/zingolabs/zexcavator), şu anda Zecwallet Lite cüzdan dosyalarına ve cüzdan biçimi taşımaya odaklanan, **geliştirme aşamasında** bir Zingo Labs kurtarma projesidir. README dosyası, ZeWIF için daha kapsamlı destek geliştirilmeye devam ederken fonlarını kurtarmak isteyen kullanıcılara şu anda **Zingolib** dışa aktarma seçeneğini öneriyor.

Bunu varsayılan kurtarma yolu olarak değil, ileri düzey ve özel durumlara yönelik bir araç olarak değerlendirin. Sıradan Zecwallet Lite kurtarma ifadeleri, cüzdan dosyaları, zcashd `wallet.dat` ve desteklenen bağımsız harcama anahtarları için önce Argos'ü deneyin. ZExCavator ile kurtarılan herhangi bir şeyi kullanmadan önce bakımı sürdürülen bir cüzdanda doğrulayın.

## Kurtarma ifadesi olmadan profesyonel kurtarma

Kurtarma ifadesi veya anahtar kayıpsa, kendi barındırdığınız bir geri yükleme işlemini başlatamazsınız. Bu durumda olan bazı kişiler unutulmuş parolalar, donanım arızaları veya okunamayan diskler için profesyonel kurtarma şirketlerinden yardım alıyor.

Bu yöntem, hâlâ elinizde olan bir kurtarma ifadesini geri yüklemekle aynı şey değildir. Sizin için bir şeyi “”kurtarmayı”” teklif eden kimseye çalışan kurtarma ifadenizi vermeyin. Bu hizmetin dolandırıcılık amaçlı olanı yaygındır.

[Unciphered](https://unciphered.com) bu işi kendi bünyesinde yapan ve Wired gibi yayınlarda yer almış bir şirkettir. Bu, genel amaçlı bir kripto kurtarma hizmetidir; Zcash'e özel bir araç değildir ve hizmet için ücret alır. ZecHub hiçbir kurtarma şirketini onaylamaz. Bu yolu seçerseniz resmi alan adını kendiniz doğrulayın ve önce size özel mesaj gönderen herkesi dolandırıcı kabul edin.

Çalışan bir kurtarma ifadeniz veya harcama anahtarınız hâlâ varsa, bunun yerine kendi bilgisayarınızda Zkool ya da Argos gibi kendi barındırdığınız bir kurtarma yöntemiyle başlayın.

## YWallet artık bakımı sürdürülen bir araç değil

YWallet uzun süre bu sayfada önerilen kurtarma aracıydı ve birçok eski kılavuz hâlâ ona yönlendiriyor.

Geliştiricisi artık YWallet'ün Ironwood güncellemesinden beri Zcash'ü desteklemediğini belirtiyor ve Zcash kullanıcılarını bakımı sürdürülen halefi **Zkool**'e yönlendiriyor. Eski YWallet kurtarma ifadesi/anahtar verilerini saklayın, ancak YWallet içinde yeni bir Zcash taşıma işlemi başlatmayın.

YWallet'den kalan Zcash kurtarma verileriniz varsa, bunları yukarıda açıklanan desteklenen kurtarma ifadesi/anahtar yolunu kullanarak Zkool içinde geri yükleyin.

## İlgili sayfalar

- [Cüzdanlar](/using-zcash/wallets) - bakımı sürdürülen cüzdanlar ve Argos dahil Ironwood hazırlık durumları
- [Ironwood](/zcash-tech/ironwood) - yükseltmenin neleri değiştirdiği ve fonların neden taşındığı
- [Memonlar](/using-zcash/memos) - şifreli memoların nasıl çalıştığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama yetkisi olmadan salt okunur erişim
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - kullanılabilen herkese açık lightwalletd uç noktaları Argos
- [Argos kullanıcı kılavuzu](https://argos.sovright.com/guide.html) - Sovright tarafından hazırlanan resmi anlatım
- [Naomi Brockwell'in kurtarma araçları üzerine yazısı](https://x.com/naomibrockwell/status/2079146521405333526) - Argos anlatımı ve profesyonel kurtarma hakkında bir not
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - ZEC işlemini THORChain takası veya NEAR Omni köprüsü üzerinden izleyin (ücretsiz, anahtar gerektirmez, salt okunur)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - NEAR Omni köprüsünün alacak olarak kaydetmediği bir ZEC yatırma işlemi için kendi iade adımları (ücretsiz, anahtar gerektirmez, salt okunur)
