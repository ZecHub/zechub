# Zcash Cüzdan Fonlarının Kurtarılması

> **NU7, 6 Kasım 2026'da (UTC), 3.543.405 numaralı blokta Mainnet'te etkinleştirildi.** 4. sürüm işlemlerine izin vermez ([ZIP 2003](https://zips.z.cash/zip-2003)) ve Sprout fonları yalnızca 4. sürüm işlemlerinde harcanabildiğinden, eski Sprout havuzundan çıkış için kullanılan geçiş yolu artık çalışmaz.
>
> **Sprout artık buzda donmuş durumda.** Mevcut araçlar artık Sprout fonlarını Sapling, şeffaf adreslere veya başka herhangi bir hedefe taşıyamaz. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yönteminin geliştirilmesi olasılığını açık bırakır; ancak şu anda böyle bir yöntem planlanmamaktadır. Sprout anahtarlarına sahipseniz onları güvende tutun.

Hangi kurtarma yolunun işe yaradığı, elinizde ne olduğuna ve fonların nerede bulunduğuna bağlıdır. Kurtarma ifadeleri, harcama anahtarları, görüntüleme anahtarları ve cüzdan dosyaları birbirinin yerine kullanılamaz. Bir kurtarma ifadesi birçok cüzdan için cüzdan anahtarları türetebilir, ancak tüm eski anahtarların veya cüzdan dosyalarının yerini tutmaz. Bir görüntüleme anahtarı korumalı etkinliği gösterebilir, ancak harcamaya yetki veremez.

## Güvenlik ve sorumluluk

Kullanıcıların özel anahtarlarla işlem yapmanın risklerini anlaması ve bu anahtarları yetkisiz erişime karşı koruması çok önemlidir. Fonların güvenliği, kullanıcının özel anahtarlarını koruma sorumluluğuna bağlıdır. Kurtarma için doğru harcama yetkisine ve fonları tutan havuz için hâlen desteklenen bir yola sahip olmanız gerekir. Kurtarma materyallerini gizli tutun ve kurtarma ifadelerini, harcama anahtarlarını veya cüzdan dosyalarını güvenmediğiniz hiç kimseyle paylaşmayın.

## Elinizdekilerle başlayın

> **Başlamadan önce:** Öncelikle **neyi kurtardığınızı ve elinizde hangi kurtarma materyallerinin hâlâ bulunduğunu** belirleyin. Güncel bir cüzdan kurtarma ifadesi veya desteklenen Sprout dışı harcama anahtarı için normal bir geri yükleme yeterli olabilir. Zecwallet Lite kurtarma ifadesi, eski bir `wallet.dat` ya da tek başına bulunan Sapling veya Sprout harcama anahtarı gibi eski materyaller için özel bir kurtarma yolu gerekebilir.
>
> Fonların **Sprout** içinde olduğunu düşünüyorsanız, kurtarma için zaman ayırmadan önce harcama yetkinizin hâlâ bulunduğunu doğrulayın. Tek başına bir `zc...` adresi veya görüntüleme materyali fonları taşımaya yetmez.
>
> **YWallet, Ironwood sonrasında Zcash desteğini sonlandırdı.** Desteklenen kurtarma ifadeleri ve anahtarlardan yapılan olağan Sprout dışı geri yüklemeler için **Zkool** kullanın. Zecwallet Lite kurtarma, eski cüzdan dosyaları ve tek başına bulunan Sapling/Sprout harcama anahtarları için **Argos** kullanın. Sprout için önce Argos yolunu deneyin; kapsamlı alan kılavuzunda eski yan dosya yedek yolu açıklanıyor.
>
> Aşağıdaki tabloyu, hatırladığınız kurtarma aracına göre değil, **gerçekte elinizde ne olduğuna** göre kullanın.

| Elinizde olan | Buradan başlayın |
| --- | --- |
| Güncel veya yakın zamanda sürdürülen bir cüzdandan kurtarma ifadesi ya da desteklenen **korumasız Sprout harcama anahtarı**; eski YWallet Zcash materyalleri de dâhil | [Zkool](#fund-recovery-with-zkool) |
| Yalnızca **görüntüleme anahtarı** | Zkool, desteklenen görüntüleme anahtarlarını salt okunur erişim için içe aktarabilir; ancak görüntüleme anahtarı kurtarma amacıyla harcama yapmaya yetki veremez. İlgili kurtarma ifadesini veya harcama anahtarını bulun. |
| 24 kelimelik bir **Zecwallet Lite** kurtarma ifadesi | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Bir Zecwallet Lite veya zcashd `wallet.dat` ya da bağımsız bir Sapling / Sprout harcama anahtarı | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). 18 Eylül 2026 itibarıyla güncel ve tercih edilen sürüm v1.3.0'dır; `wallet.dat` ve Sprout kurtarması için v1.2.0 veya sonrasını kullanın. |
| Argos tarafından işlenemeyen Sprout materyalleri veya eski bileşenleri kendi denetiminizde tutmak istediğiniz bir kurtarma işlemi | [kapsamlı alan kılavuzu](/research/zec-pool-migration/view) içindeki eski yan dosya yolunu kullanın. |
| Çalışan bir kurtarma ifadeniz veya harcama anahtarınız yok, ancak kilitli bir cihazınız, unutulmuş bir parolanız ya da arızalı bir diskiniz var | [Profesyonel kurtarma](#professional-recovery-when-you-do-not-have-the-seed). Çalışan bir kurtarma ifadesini veya harcama anahtarını, size kendiliğinden ulaşan hiç kimseye asla göndermeyin. |

## Eski korumalı fonlar: Sprout, Sapling ve Orchard

Eski korumalı ZEC birimlerinin kurtarma kapsamında taşınması gerekebilir. İzlenecek yol, fonları şu anda hangi korumalı havuzun tuttuğuna bağlıdır.

### Hangi havuz için hangi yol

| Fonlarınızın bulunduğu yer | Geçiş yolu | Yapmanız gereken |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | `wallet.dat` veya bağımsız bir Sprout harcama anahtarınız varsa önce güncel Argos kurtarma yolunu deneyin. Argos uygun değilse kapsamlı alan kılavuzundaki eski yan dosya yolunu kullanın. Sprout önce Sapling havuzuna ulaşmalı, ardından Ironwood havuzuna taşınmalıdır. NU7 etkinleştirildiğinden beri (3.543.405 numaralı blok), Sprout fonları Mainnet üzerinde taşınamaz; yukarıdaki nota bakın. |
| **Sapling** | **Sapling → Ironwood** | Sprout kurtarma ortamı gerekmez. Söz konusu Sapling hesabınızı kurtarabilen veya harcama yapabilen ve Ironwood işlemleri oluşturabilen güncel bir cüzdan kullanın. Yalnızca Ironwood desteği olması, eski Sapling kurtarmasının desteklendiğini kanıtlamaz. |
| **Orchard** | **Orchard → Ironwood** | Orchard havuzundan yalnızca çıkış yapılabilir. Güncel ve uyumlu bir cüzdanın yerleşik Orchard-Ironwood geçiş akışını kullanın. Bkz. [Kurtarılan fonlar ve Ironwood havuzu](#recovered-funds-and-the-ironwood-pool). |

### Beş soruluk karar akışı

1. **Fonlar Sprout içinde mi?** Tek başına bir kurtarma ifadesi, Sprout için değil, sonraki Sapling/Orchard dönemine ait bir kurtarma yolunu gösterir. Bir `zc...` adresi veya geri yüklenen cüzdanda Sprout bakiyesi görünmesi, fonların Sprout içinde olduğunu gösterir.
2. **Hangi kurtarma materyallerine sahipsiniz?** `wallet.dat`, eski bilgisayarı veya veri dizinini, `z_exportwallet` yedeğini ya da dışa aktarılmış Sprout harcama anahtarını arayın. Tek başına bir `zc...` adresi yeterli değildir.
3. **Argos mı, eski yan dosya mı?** `wallet.dat` veya bağımsız bir Sprout harcama anahtarınız varsa ve yalnızca fonları taşımak istiyorsanız önce [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) yolunu deneyin. Argos materyalleri işleyemezse veya tüm kurtarma bileşenlerini kendi denetiminizde tutmak istiyorsanız kapsamlı alan kılavuzundaki eski yan dosya yolunu kullanın.
4. **Senkronize edilmiş, budanmamış bir zcashd veri dizininiz zaten var mı?** Bu yalnızca eski yan dosya yolu için önemlidir. Mevcut düğüm verilerini yalnızca düzgün bir kapatmanın ardından kopyalayın; aksi hâlde alan kılavuzu anlık görüntü veya sıfırdan başlama seçeneklerini açıklar.
5. **Fonlar nereye ulaşacak?** **Ironwood.** Tek bir doğrudan Sprout-Ironwood işlemi olmadığından, Sprout önce Sapling havuzundan geçer. Sapling noktasında durmayın.

### Kapsamlı ZEC Havuzu Geçiş Alan Kılavuzu

Ayrıntılı kurtarma yolları, komutlar, ücretler, donanım gereksinimleri, gizlilikle ilgili hususlar, sorun giderme ve kaynak notları dâhil geçişin tamamına ilişkin başvuru için kapsamlı kılavuzu okuyun.

**Sürüm 1.1 · Güncelleme: 18 Eylül 2026**

[Kapsamlı ZEC Havuzu Geçiş Alan Kılavuzunu ZecHub](/research/zec-pool-migration/view) içinde okuyun

## Zkool ile Fon Kurtarma

[Zkool](https://github.com/hhanh00/zkool2/releases), aynı geliştiricinin YWallet projesinin sürdürülen Zcash halefidir. Eski Sapling anahtarları da dâhil olmak üzere şeffaf ve modern korumalı kurtarma yollarını destekler; ancak **Sprout desteği yoktur**.

Burada iki durum ele alınmaktadır:

1. Bir kurtarma ifadesinden, özel anahtardan veya görüntüleme anahtarından **hesap geri yükleme**
2. Yalnızca şeffaf adresleri desteklemiş bir cüzdandaki fonları **başka bir adrese taşıma**

### 1) Hesap Geri Yükleme

1. Zkool uygulamasını [sürümler sayfasından](https://github.com/hhanh00/zkool2/releases) yükleyip açın.
2. **Account Manager** (ana sayfa) ekranında **New Account** ekranına geçmek için **+** düğmesine dokunun.
3. Bu hesabı tanımlamak için bir **Account Name** girin.
4. **Restore Account?** seçeneğini açın. Böylece anahtar ve başlangıç yüksekliği alanları görünür.
5. Anahtarınızı **Key (Seed Phrase, Private Key, or Viewing Key)** alanına yapıştırın. Zkool kurtarma ifadelerini, Sapling gizli anahtarlarını, şeffaf genişletilmiş anahtarları ve desteklenen görüntüleme anahtarlarını kabul eder. Görüntüleme anahtarı salt okunurdur ve harcama yapmaya yetki veremez.
6. Eski bir hesap için **Birth Height** girin. Zkool bu yükseklikten önceki blokları taramaz; bu nedenle emin değilseniz cüzdanın ilk etkinliğinden daha eski bir yükseklik seçin. Başlangıç yüksekliğini çok ileri bir tarihe ayarlarsanız gerçek işlemler eksik görünebilir.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hesabı kaydedin ve eşitleyin.

### Başka bir cüzdandan kurtarma ifadesi geri yükleme

Kurtarma ifadesi ZIP 316 standardını kullanan bir cüzdandan geldiyse (önceden Zashi olarak bilinen ZODL, Zingo veya zcashd dâhil), kaydetmeden önce **Advanced Options** seçeneğini açın ve **Use Internal Change** seçeneğini etkinleştirin.

ZIP 316 ayrı bir dahili/değişiklik adresi kullanır. Bu hesaplardan birini **Use Internal Change** seçeneğini açmadan geri yüklemek, fonlar hâlâ mevcut olsa da para üstü çıktıların eksik görünmesine yol açabilir.

**Advanced Options** altında iki alan daha bulunur:

- **Extra Passphrase (optional)**, yalnızca orijinal cüzdan bir ek parola kullandıysa
- Orijinal cüzdan tek bir kurtarma ifadesinde birden fazla hesap tutuyorsa **Account Index**. Fonlar farklı bir dizinde olabilir.

> **Bu iki seçenek yalnızca Key alanında geçerli bir kurtarma ifadesi varsa görünür.** Alan boşken veya özel ya da görüntüleme anahtarı içerirken Zkool yalnızca **Use Internal Change** ve **H/W Ledger** seçeneklerini gösterir. Önce kurtarma ifadesini yapıştırın, ardından Advanced Options'ı açın.

### 2) Yalnızca Şeffaf Adresleri Destekleyen Bir Cüzdandaki Fonları Taşıma

Eski cüzdan veya hesapta yalnızca **şeffaf ZEC** fonları varsa önce hesabı geri yükleyin, kullanılmış tüm şeffaf adresleri bulun ve ardından fonları denetiminizdeki güncel bir korumalı hedefe taşıyın. Eski bir cüzdan markasının her zaman yalnızca şeffaf adresleri desteklediğini varsaymayın; bazı ürünler sonraki sürümlerde korumalı desteği ekledi.

1. Yukarıdaki adımları kullanarak hesabı geri yükleyin.
2. Hesabı açın ve **Receive Funds** sayfasına gidin.
3. Üst çubuktaki büyütece (**Find other transparent addresses**) dokunun. Ledger ve Exodus gibi adresleri döndüren cüzdanlar tek bir kurtarma ifadesinden çok sayıda şeffaf adres üretir; bu seçenek fon tutan adresleri bulur.
4. **Ardından hesabı sıfırlayıp yeniden eşitleyin.** Yeni bulunan adreslerin bakiyeleri ancak sonraki taramada görünür; bunu atlarsanız fon taşıma işlemi hiçbir şey bulmamış gibi görünür.
5. **Send** sayfasına gidin. Bakiyenin yanında üç simge düğmesi görürsünüz. Üzerlerinde metin etiketi yoktur; adlarını görmek için imleci üzerlerinde bekletin veya uzun basın:
   - **Shield One** (çizgili kalkan) her seferinde tek bir şeffaf adresteki fonları taşır.
   - **Shield All** (dolu kalkan) tüm şeffaf adreslerdeki fonları tek seferde taşır.
   - **Unshield All** (açık asma kilit) fonları ters yönde, şeffaf bir adrese taşır.

> **Shield One daha gizli bir seçenektir.** Birden fazla adresi tek bir işlemde korumalı hâle getirmek, bu adresleri herkese açık biçimde aynı kişiye bağlar. Shield All işlemini başlatmadan önce Zkool da bu konuda uyarır.

6. İşlemi gözden geçirin ve gönderin.

Unshield All, yalnızca şeffaf adres kabul eden bir borsaya para çekerken kullanışlıdır. Koruma düğmeleri yalnızca hesabın korumalı bir adresi varsa görünür; Unshield All ise yalnızca şeffaf bir adres varsa görünür.

## Zecwallet Lite ve Argos ile eski cüzdan kurtarma

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) artık sürdürülmüyor ve deposu arşivlenmiş durumda. Kurtarma ifadesi türetme yöntemi, güncel cüzdanlarda kullanılan düzenden farklıdır; bu nedenle aynı ifadeyi modern bir cüzdana aktarmak, Zecwallet Lite tarafından ek türetilmiş adreslerde tutulan fonları bulamayabilir. Sovright tarafından geliştirilen [Argos](https://argos.sovright.com), bu ve diğer eski kurtarma durumları için hazırlanmış bir masaüstü kurtarma çalışma alanıdır.

Argos, Zecwallet Lite kurtarma ifadelerini ve cüzdan dosyalarını, zcashd `wallet.dat` değerlerini, bağımsız Sapling genişletilmiş harcama anahtarlarını ve Sprout harcama materyallerini okur. Sprout için yalnızca Zecwallet Lite kurtarma ifadesi yeterli değildir; çünkü bu anahtarlar ayrı olarak oluşturulmuştur. Argos günlük kullanım için bir cüzdan değil, kurtarma aracıdır: kaynak materyali yerel olarak inceleyin, tarayın, ardından fonları denetiminizdeki sürdürülen bir cüzdana taşıyın.

Least Authority, aracı [denetlemiştir](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Kurtarma işlemi ücretsizdir. Fonları taşırken isteğe bağlı olarak Sovright için bağış yapmanız istenebilir.

> **Kurtarma ifadesini asla bir web sitesine yazmayın.** Argos sitesi yalnızca indirme bağlantısını ve [kullanım kılavuzunu](https://argos.sovright.com/guide.html) sunar. Anahtarlar imzalı masaüstü uygulamasında kalır. Doğrulama, BIP-39 sağlama toplamına göre yerel olarak yapılır. Tarama başladığında kurtarma ifadesi alanı temizlenir. “Fonlarınızı kurtarmanıza yardım etmek için” bu ifadeyi isteyen herkes dolandırıcıdır.

### Argos uygulamasını açmadan önce

1. Masaüstü uygulamasını [resmî Argos sitesinden](https://argos.sovright.com) veya [GitHub sürümler sayfasından](https://github.com/sovright/argos/releases) indirin. Yayımlandıysa sağlama toplamlarını veya imzaları doğrulayın.
2. Güncel Argos sürümünü kullanın. 18 Eylül 2026 itibarıyla güncel ve tercih edilen sürüm **v1.3.0**'dır. `wallet.dat` ve Sprout kurtarması için **v1.2.0 veya sonrasını** kullanın. 1.1.0'dan eski derlemeler hâlâ tarama yapabilir, ancak ağın reddettiği Ironwood öncesi kurallarına göre fon taşıma işlemleri oluşturur; güncelleyip yeniden deneyin.
3. Güvendiğiniz bir bilgisayarda çalışın. Tam disk şifrelemesini tercih edin. Kurtarma ifadesi, ek parola veya harcama anahtarı görünür durumdayken ekranınızı paylaşmayın.
4. Denetiminizdeki sürdürülen bir cüzdandan, örneğin [ZODL](https://zodl.com/), hedef olarak kullanabileceğiniz bir Unified Address hazır edin. Argos içine yapıştırmadan önce adresi o cüzdanda doğrulayın.

### Kurtarma ifadesiyle kurtarma

1. Argos uygulamasını açın ve **I have my 24-word seed phrase** seçeneğini belirleyin. Kurtarma ifadesiyle kurtarma için cüzdan dosyası gerekmez.
2. İfadeyi yapıştırıp **Validate seed** düğmesine tıklayın. İfadenin geçerli olduğu belirtilirse devam edin.
3. **Birthday block height** değerini veya cüzdanın oluşturulduğu zamana ilişkin en yakın tahmini girin. Daha eski bir yükseklik taramayı yavaşlatır, ancak çok geç bir tarih tahmin etmekten daha güvenlidir.
4. Sunucu kontrollerinde güncel sunucu ön ayarını kullanın veya lightwalletd URL'lerini girin. Virgülle ayrılmış URL'ler sırayla denenir. Herkese açık örnekler:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Hedef Unified Address'i yapıştırın.
6. **start scan** düğmesine tıklayın. Bu işlem, başlangıç yüksekliğine bağlı olarak dakikalar veya günler sürebilir. Aynı çalışma alanını kapatıp yeniden açabilirsiniz; tarama kaldığı yerden devam eder.
7. Tarama tamamlandığında bakiyeleri, tahmini ücreti ve hedefi gözden geçirin, ardından **sweep** düğmesine tıklayın.

Fon taşıma işlemini ağa yayımlamak geri alınamaz. İlgili tüm havuzlardaki fonlar taşınana ve hedef cüzdanda beklenen fonlar görünene kadar orijinal cüzdan dosyasını saklayın. Kurtarma tamamlandığında eski sırları yeni işlemler için kullanmaya devam etmek yerine kullanımdan kaldırın.

### Cüzdan dosyaları ve bağımsız anahtarlar

Hoş geldiniz ekranında **I have a wallet file** seçeneği; bir Zecwallet Lite dosyasını, bir zcashd `wallet.dat` değerini veya bağımsız Sapling genişletilmiş harcama anahtarlarını kapsar. Bağımsız Sprout harcama anahtarı kurtarması, Argos uygulamasının Sprout kurtarma yolu/CLI arayüzü üzerinden yapılır.

Argos, cüzdan dosyalarını değiştirmeden okur. Cüzdan şifreliyse istendiğinde ek parolayı girin; parola bellekte kullanılır ve diske yazılmaz. Taramayı başlatmadan önce şeffaf, Sapling ve Sprout anahtar sayımlarını gözden geçirin.

Görüntüleme anahtarları, harcamaya yetki veremedikleri için fon taşıma işleminde kabul edilmez.

### Sprout notları

Bir Zecwallet Lite kurtarma ifadesi Sprout anahtarlarını türetmez. Bu anahtarlar ayrı olarak oluşturulmuştur. Sprout değerlerini bir zcashd `wallet.dat` üzerinden veya CLI içindeki bağımsız bir harcama anahtarından kurtarın.

Dosyada zaten harcanabilir note verileri ve önbelleğe alınmış bir witness varsa Argos, zincir taraması yapmadan **Sprout fonlarını taşıma** seçeneği sunabilir. Aksi hâlde P2P ağı üzerinden kaldığı yerden sürdürülebilen tam blok taraması yapabilir. Bu tarama büyük ve yavaştır. Yazdığı kontrol noktası harcama yetkisi içerir; bu nedenle onu orijinal cüzdan gibi koruyun.

Sprout değeri yalnızca Sapling havuzuna ulaşabilir. Sapling fonları onaylanıp harcanabilir hâle geldikten sonra, kurtarılan Sapling hesabını destekleyen güncel bir cüzdanla **Ironwood** havuzuna taşıyın. Sapling noktasında durmayın.

## Kurtarılan fonlar ve Ironwood havuzu

Ironwood (NU6.3) yükseltmesi 28 Temmuz 2026'da etkinleştirildiğinden beri Orchard havuzu yalnızca harcama için kullanılabilir. Bu havuza yeni değer giremez; mevcut değer ise turnike üzerinden Ironwood havuzuna çıkar.

Kurtarılan fonlarınız Orchard havuzundaysa, **güncel bir cüzdanın yerleşik geçiş akışını** kullanarak Ironwood havuzuna taşıyın. Orchard havuzu, NU6.3 sonrasında yalnızca çıkış için kullanılabilir.

Zkool 6.37.0, 12 Kasım 2026 itibarıyla günceldir ve Ironwood desteği sunar. 6.35.0 veya sonrasını kullanın: daha eski derlemeler NU7 için Mainnet etkinleştirme yüksekliğini (3.543.405 numaralı blok) bilmez ve NU7 öncesi kurallara göre işlem oluşturur ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Geçiş tasarımı gizliliğe odaklıdır, ancak ZIP 318 ile uyumluluk iddiasıyla aynı anlama gelmez. Diğer güncel cüzdanlar, ZIP 318 tarzı aşamalı geçiş kullanabilir. Elle tutar veya zamanlama belirlemek yerine, yüklediğiniz cüzdanın güncel geçiş ekranındaki yönergeleri ve sürüm notlarını izleyin.

Aşamalı geçiş birden fazla işlem kullanabilir; bu nedenle toplam ücret, tek seferlik bir aktarımdan daha yüksek olabilir.

> **Geçiş tutarları herkese açıktır.** Değer turnikeden geçerken, gönderici ve alıcı korumalı kalmasına rağmen tutar ve blok yüksekliği zincir üzerinde görünür. Gizlilik önemliyse cüzdanın yerleşik gizli/aşamalı geçiş politikasını kullanın; uygun olduğunda Tor veya başka bir güvenilir gizlilik katmanı gibi ağ düzeyinde gizlilik araçlarından yararlanın. Ağ gizliliği IP bağlantınızı gizleyebilir; herkese açık geçiş tutarını gizleyemez.

## ZExCavator ile Derin Kurtarma

[ZExCavator](https://github.com/zingolabs/zexcavator), şu anda Zecwallet Lite cüzdan dosyalarına ve cüzdan biçimi geçişine odaklanan, **geliştirme aşamasındaki** bir Zingo Labs kurtarma projesidir. Daha kapsamlı ZeWIF desteği geliştirilmeye devam ederken README dosyası, fon kurtarma kullanıcılarına şu anda **Zingolib** dışa aktarma seçeneğini gösteriyor.

Bunu varsayılan kurtarma yolu olarak değil, ileri düzey veya uç durumlar için bir araç olarak değerlendirin. Sıradan Zecwallet Lite kurtarma ifadeleri, cüzdan dosyaları, zcashd `wallet.dat` değerleri ve desteklenen bağımsız harcama anahtarları için önce Argos aracını deneyin. ZExCavator ile kurtarılan her şeyi kullanmadan önce sürdürülen bir cüzdanda doğrulayın.

## Kurtarma ifadeniz yoksa profesyonel kurtarma

Kurtarma ifadesi veya anahtar kayıpsa kendi barındırdığınız bir geri yüklemeyi başlatamazsınız. Bu durumda olan bazı kişiler, unutulmuş parolalar, donanım arızaları veya okunamayan diskler için profesyonel kurtarma şirketlerinden yardım alır.

Bu yol, hâlâ elinizde olan bir kurtarma ifadesini geri yüklemekle aynı şey değildir. Çalışan bir kurtarma ifadesini, sizin için “kurtarmayı” teklif eden hiç kimseye vermeyin. Bu hizmetin dolandırıcılık amaçlı sunulan biçimi yaygındır.

[Unciphered](https://unciphered.com), bu işi kendi bünyesinde yapan ve Wired gibi yayınlarda ele alınmış bir şirkettir. Şirket genel bir kripto kurtarma hizmeti sunar; Zcash özelinde bir araç değildir ve yaptığı iş için ücret alır. ZecHub herhangi bir kurtarma şirketini desteklemez. Bu yolu seçerseniz resmî alan adını kendiniz doğrulayın ve size ilk mesajı atan herkesi dolandırıcı kabul edin.

Elinizde çalışan bir kurtarma ifadesi veya harcama anahtarı hâlâ varsa bunun yerine kendi makinenizde Zkool veya Argos gibi kendi barındırdığınız bir kurtarma yoluyla başlayın.

## YWallet artık sürdürülemiyor

YWallet uzun süre bu sayfada önerilen kurtarma aracıydı ve birçok eski kılavuz hâlâ bu araca yönlendiriyor.

Geliştiricisi artık Ironwood güncellemesinden beri YWallet aracının Zcash desteği sunmadığını belirtiyor ve Zcash kullanıcılarını, sürdürülen halefi olan **Zkool** aracına yönlendiriyor. Eski YWallet kurtarma ifadesi/anahtar materyallerini saklayın; ancak YWallet içinde yeni bir Zcash geçişi başlatmayın.

YWallet kaynağından Zcash kurtarma materyallerine zaten sahipseniz, yukarıdaki desteklenen kurtarma ifadesi/anahtar yolunu kullanarak Zkool içinde geri yükleyin.

## İlgili sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların bakımı yapılıyor ve Ironwood hazırlık durumları; Argos dâhil
- [Ironwood](/zcash-tech/ironwood) - yükseltmenin neleri değiştirdiği ve fonların neden taşındığı
- [Memo’lar](/using-zcash/memos) - şifrelenmiş memo’ların nasıl çalıştığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama yetkisi olmadan salt okunur erişim
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - genel lightwalletd uç noktalarını Argos kullanabilir
- [Argos kullanıcı rehberi](https://argos.sovright.com/guide.html) - Sovright tarafından sunulan resmî adım adım anlatım
- [Naomi Brockwell’in kurtarma araçları hakkında](https://x.com/naomibrockwell/status/2079146521405333526) - Argos adım adım anlatım ve profesyonel kurtarma hakkında bir not
