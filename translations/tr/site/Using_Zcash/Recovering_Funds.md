# Zcash Cüzdan Fonlarının Kurtarılması

> **NU7 6 Kasım 2026'da (UTC), 3.543.405 numaralı blokta Mainnet'te etkinleştirildi.** 4. sürüm işlemlerine ([ZIP 2003](https://zips.z.cash/zip-2003)) izin vermez ve Sprout fonları yalnızca 4. sürüm işlemlerinde harcanabilir; bu nedenle eski Sprout havuzundan çıkış için kullanılan geçiş yolu artık çalışmaz.
>
> **Sprout artık buzların içinde donmuş durumda.** Mevcut araçlar, Sprout fonlarını artık Sapling, şeffaf adreslere veya başka bir hedefe taşıyamaz. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yöntemi geliştirilmesi olasılığını açık bırakır; ancak şu anda böyle bir yöntem planlanmıyor. Sprout anahtarlarına sahipseniz onları güvende tutun.

Hangi kurtarma yolunun işe yarayacağı, elinizde ne olduğuna ve fonların nerede bulunduğuna bağlıdır. Kurtarma ifadeleri, harcama anahtarları, görüntüleme anahtarları ve cüzdan dosyaları birbirinin yerine kullanılamaz. Bir kurtarma ifadesi, birçok cüzdan için cüzdan anahtarları türetebilir; ancak eski her anahtarın veya cüzdan dosyasının yerini tutmaz. Bir görüntüleme anahtarı, korumalı etkinliği gösterebilir ancak harcama yetkisi vermez.

## Güvenlik ve sorumluluk

Kullanıcıların özel anahtarlarla ilgili riskleri anlaması ve bu anahtarları yetkisiz erişime karşı koruması çok önemlidir. Fonların güvenliği, kullanıcıların özel anahtarlarını koruma sorumluluğunu yerine getirmesine bağlıdır. Kurtarma için doğru harcama yetkisine ve fonların bulunduğu havuz için hâlen desteklenen bir yola sahip olmanız gerekir. Kurtarma materyallerinizi gizli tutun; kurtarma ifadelerini, harcama anahtarlarını veya cüzdan dosyalarını güvenmediğiniz kişilerle asla paylaşmayın.

## Elinizdekilerle başlayın

> **Başlamadan önce:** Öncelikle **neyi kurtardığınızı ve elinizde hangi kurtarma materyallerinin kaldığını** belirleyin. Güncel bir cüzdan kurtarma ifadesi veya desteklenen, Sprout olmayan bir harcama anahtarı için normal bir geri yükleme yeterli olabilir. Eski materyaller — örneğin bir Zecwallet Lite kurtarma ifadesi, eski bir `wallet.dat` veya bağımsız bir Sapling ya da Sprout harcama anahtarı — özel bir kurtarma yolu gerektirebilir.
>
> Fonların **Sprout içinde** olduğunu düşünüyorsanız kurtarma için zaman ayırmadan önce hâlâ harcama yetkiniz olduğunu doğrulayın. `zc...` adresi veya yalnızca görüntüleme materyali, fonları taşımak için yeterli değildir.
>
> **YWallet, Ironwood sonrasında artık Zcash desteklemiyor.** Desteklenen kurtarma ifadeleri ve anahtarlarla yapılan sıradan, Sprout olmayan geri yüklemeler için **Zkool** kullanın. Zecwallet Lite kurtarması, eski cüzdan dosyaları ve bağımsız Sapling harcama anahtarları için **Argos** 2.0.0 veya sonraki bir sürümü kullanın. Sprout fonları NU7 tarihinden beri taşınamıyor (yukarıdaki nota bakın); Argos cüzdan dosyasındaki Sprout kayıtlarını hâlâ tanımlıyor ancak artık bunları taramıyor veya harcamıyor.
>
> Aşağıdaki tabloyu, **gerçekte elinizde ne olduğuna** göre kullanın; daha önce kullandığınızı hatırladığınız kurtarma aracına göre değil.

| Elinizde olan | Buradan başlayın |
| --- | --- |
| Güncel veya yakın zamanda bakımı yapılmış bir cüzdandan kurtarma ifadesi ya da desteklenen **Sprout olmayan harcama anahtarı**; eski YWallet Zcash materyalleri de buna dahildir | [Zkool](#fund-recovery-with-zkool) |
| **Yalnızca görüntüleme anahtarı** | Zkool, salt okunur erişim için desteklenen görüntüleme anahtarlarını içe aktarabilir; ancak görüntüleme anahtarı kurtarma amacıyla harcama yetkisi vermez. İlgili kurtarma ifadesini veya harcama anahtarını bulun. |
| 24 kelimelik bir **Zecwallet Lite** kurtarma ifadesi | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Bir Zecwallet Lite veya zcashd `wallet.dat` ya da bağımsız bir Sapling harcama anahtarı | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026) veya sonraki bir sürümü kullanın: bu, NU7 sürümüdür ve Argos ekibi, yeni bir süpürme işlemi yapmadan önce 1.6.1 ve önceki sürümlerin kullanıcılarından güncelleme yapmalarını istiyor. |
| Sprout materyalleri (bir `wallet.dat` içindeki `zc...` bakiye veya bir Sprout harcama anahtarı) | NU7 tarihinden beri hiçbir araç bunları taşıyamıyor; bu sayfanın üst kısmındaki nota bakın. Güvende tutun. [full field guide](/research/zec-pool-migration/view) içindeki eski sidecar yolu Mainnet'te artık çalışmıyor. |
| Çalışan kurtarma ifadesi veya harcama anahtarı yok; ancak kilitli bir cihaz, unutulmuş bir parola ya da arızalı bir disk var | [Profesyonel kurtarma](#professional-recovery-when-you-do-not-have-the-seed). Çalışan bir kurtarma ifadesini veya harcama anahtarını, sizden habersizce iletişime geçen birine asla göndermeyin. |

## Eski korumalı fonlar: Sprout, Sapling ve Orchard

Eski korumalı ZEC, kurtarma işleminin bir parçası olarak taşınmayı gerektirebilir. İzlenecek yol, fonların şu anda hangi korumalı havuzda bulunduğuna bağlıdır.

### Hangi havuz için hangi yol

| Fonlarınızın bulunduğu yer | Taşıma yolu | Yapılacaklar |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (artık mümkün değil) | NU7 etkinleştirildiğinden beri (3.543.405 numaralı blok), Sprout fonları Mainnet'te taşınamıyor; yukarıdaki nota bakın. `wallet.dat` veya Sprout harcama anahtarınızı güvende tutun. Argos 2.0.0, Sprout tarama ve harcama özelliklerini kaldırdı; eski sidecar yolu ise NU7 tarafından engellenen 4. sürüm işlemlerine bağlıdır. |
| **Sapling** | **Sapling → Ironwood** | Sprout kurtarma ortamına gerek yoktur. Hem belirli Sapling hesabınızı kurtarabilen veya bu hesaptan harcama yapabilen hem de Ironwood işlemleri oluşturabilen güncel bir cüzdan kullanın. Yalnızca Ironwood desteğinin olması, eski Sapling kurtarma desteğini kanıtlamaz. |
| **Orchard** | **Orchard → Ironwood** | Orchard yalnızca çıkış içindir. Uyumlu ve güncel bir cüzdanın yerleşik Orchard-Ironwood taşıma akışını kullanın. [Recovered funds and the Ironwood pool](#recovered-funds-and-the-ironwood-pool) sayfasına bakın. |

### Beş soruluk karar akışı

1. **Sprout mi?** Yalnızca bir kurtarma ifadesi, daha yeni Sapling/Orchard dönemi için bir kurtarma yoluna işaret eder; Sprout için değil. Bir `zc...` adresi veya geri yüklenen bir cüzdanın Sprout bakiyesi bildirmesi, Sprout durumuna işaret eder.
2. **Elinizde hangi kurtarma materyalleri var?** `wallet.dat`, eski bilgisayarı veya veri dizinini (datadir), bir `z_exportwallet` yedeğini ya da dışa aktarılmış bir Sprout harcama anahtarını arayın. Tek başına bir `zc...` adresi yeterli değildir.
3. **Argos mı, yoksa eski sidecar mı?** Sprout için NU7 tarihinden beri ikisi de işe yaramıyor: anahtarları saklayın ve burada durun. Şeffaf Sapling veya Orchard fonları için, bir `wallet.dat` içindeki fonlarda, bir Zecwallet Lite kurtarma ifadesi veya dosyasında ya da bağımsız bir Sapling harcama anahtarında [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 veya sonraki bir sürümünü kullanın.
4. **Zaten eşitlenmiş, budanmamış bir zcashd veri dizininiz var mı?** Bu yalnızca eski sidecar yolu için önemlidir. Mevcut düğüm verilerini yalnızca düzgün bir kapatmanın ardından kopyalayın; aksi takdirde alan kılavuzu, anlık görüntü veya sıfırdan kurulum seçeneklerini açıklar.
5. **Fonlar nereye ulaşacak?** **Ironwood.** Tek bir doğrudan Sprout-Ironwood işlemi olmadığı için Sprout önce Sapling üzerinden geçer. Sapling noktasında durmayın.

### Tam ZEC Havuz Taşıma Alan Kılavuzu

Ayrıntılı kurtarma yolları, komutlar, ücretler, donanım gereksinimleri, gizlilikle ilgili hususlar, sorun giderme ve kaynak notları dâhil olmak üzere eksiksiz taşıma başvuru kaynağı için tam kılavuzu okuyun.

**Sürüm 1.1 · 18 Eylül 2026'da güncellendi**

[Tam ZEC Havuz Taşıma Alan Kılavuzunu ZecHub](/research/zec-pool-migration/view) içinde okuyun

## Zkool ile Fon Kurtarma

[Zkool](https://github.com/hhanh00/zkool2/releases), aynı geliştiricinin YWallet uygulamasının bakımı sürdürülen Zcash halefidir. Eski Sapling anahtarları da dâhil olmak üzere şeffaf ve modern korumalı kurtarma yollarını destekler; ancak **Sprout desteklemez**.

Burada iki durum ele alınıyor:

1. Bir kurtarma ifadesinden, özel anahtardan veya görüntüleme anahtarından **hesabı geri yükleme**
2. Yalnızca şeffaf adresleri desteklemiş bir cüzdandaki fonları **süpürme**

### 1) Hesabı Geri Yükleme

1. [releases page](https://github.com/hhanh00/zkool2/releases) sayfasından Zkool uygulamasını yükleyip açın
2. **Account Manager** (ana sayfa) ekranında **+** düğmesine dokunarak **New Account** ekranına geçin
3. Bu hesabı tanımlamak için bir **Account Name** girin
4. **Restore Account?** seçeneğini açın. Böylece anahtar ve başlangıç blok yüksekliği alanları görünür
5. Anahtarınızı **Key (Seed Phrase, Private Key, or Viewing Key)** alanına yapıştırın. Zkool kurtarma ifadelerini, Sapling gizli anahtarlarını, şeffaf genişletilmiş anahtarları ve desteklenen görüntüleme anahtarlarını kabul eder. Görüntüleme anahtarı salt okunurdur ve harcama yetkisi vermez.
6. Eski bir hesap için **Birth Height** girin. Zkool bu yükseklikten önceki blokları taramaz; bu nedenle emin değilseniz cüzdanın ilk etkinlik tarihinden önceki bir yükseklik seçin. Başlangıç blok yüksekliğinin gereğinden geç ayarlanması, gerçek işlemlerin eksik görünmesine yol açabilir.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Hesabı kaydedip eşitleyin

### Başka bir cüzdandan kurtarma ifadesini geri yükleme

Kurtarma ifadesi, ZIP 316 standardını izleyen bir cüzdandan geldiyse — ZODL (eski adıyla Zashi), Zingo veya zcashd dâhil — **Advanced Options** seçeneğini açın ve kaydetmeden önce **Use Internal Change** seçeneğini etkinleştirin.

ZIP 316, ayrı bir dahili/değişim adresi kullanır. Bu hesaplardan birini **Use Internal Change** seçeneği olmadan geri yüklemek, fonlar hâlâ mevcut olsa bile para üstü çıktılarının eksik görünmesine yol açabilir.

**Advanced Options** altında iki alan daha bulunur:

- **Extra Passphrase (optional)**, yalnızca orijinal cüzdanda kullanıldıysa
- **Account Index**, orijinal cüzdanda tek bir kurtarma ifadesi altında birden fazla hesap varsa. Fonlar farklı bir dizinde olabilir

> **Bu iki seçenek yalnızca Key alanında geçerli bir kurtarma ifadesi bulunduğunda görünür.** Alan boşsa veya özel ya da görüntüleme anahtarı içeriyorsa Zkool yalnızca **Use Internal Change** ve **H/W Ledger** seçeneklerini gösterir. Önce kurtarma ifadesini yapıştırın, sonra Advanced Options'ı açın.

### 2) Yalnızca Şeffaf Adresleri Destekleyen Bir Cüzdandaki Fonları Süpürme

Eski cüzdan veya hesapta **yalnızca şeffaf ZEC** varsa önce hesabı geri yükleyin, kullanılan tüm şeffaf adresleri bulun ve ardından fonları kontrolünüzdeki güncel bir korumalı hedefe taşıyın. Eski bir cüzdan markasının her zaman yalnızca şeffaf adresleri desteklediğini varsaymayın; bazı ürünler sonraki sürümlerde korumalı adres desteği ekledi.

1. Yukarıdaki adımları kullanarak hesabı geri yükleyin
2. Hesabı açıp **Receive Funds** sayfasına gidin
3. Üst çubuktaki büyütece dokunun (**Find other transparent addresses**). Ledger ve Exodus gibi adresleri döndüren cüzdanlar, tek bir kurtarma ifadesinden birçok şeffaf adres üretir; bu özellik de fon bulunan adresleri bulur
4. **Ardından hesabı sıfırlayıp eşitleyin.** Yeni bulunan adreslerin bakiyeleri ancak sonraki taramada görünür; bu adımı atlarsanız süpürme işlemi hiçbir şey bulmamış gibi görünür
5. **Send** sayfasına gidin. Bakiyenin yanında üç simge düğmesi bulunur. Üzerlerinde metin etiketi yoktur; adlarını görmek için üzerlerine gelin veya uzun basın:
   - **Shield One** (çizgili kalkan), her seferinde tek bir şeffaf adresi taşır
   - **Shield All** (dolu kalkan), tüm şeffaf adreslerdeki her şeyi bir kerede taşır
   - **Unshield All** (açık asma kilit), ters yönde, şeffaf bir adrese taşır

> **Shield One daha gizli bir seçenektir.** Birden fazla adresi tek işlemde korumaya almak, bu adresleri herkese açık şekilde aynı kişiye bağlar. Zkool, Shield All çalıştırılmadan önce bu konuda kendisi uyarı verir.

6. İşlemi gözden geçirip gönderin

Unshield All, yalnızca şeffaf adresleri kabul eden bir borsaya para çekerken kullanışlıdır. Koruma düğmeleri yalnızca hesabın bir korumalı adresi varsa; Unshield All ise yalnızca şeffaf adresi varsa görünür.

## Zecwallet Lite ve Argos ile eski cüzdan kurtarma

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) artık bakımı yapılmıyor ve deposu arşivlendi. Kurtarma ifadesi türetme yöntemi, güncel cüzdanların kullandığı düzenden farklıdır; bu nedenle aynı ifadeyi modern bir cüzdana aktarmak, Zecwallet Lite'in türetilen ek adreslerinde tutulan fonları gözden kaçırabilir. Sovright tarafından geliştirilen [Argos](https://argos.sovright.com), bu ve diğer eski kurtarma durumları için tasarlanmış bir masaüstü kurtarma çalışma alanıdır.

Argos, Zecwallet Lite kurtarma ifadelerini ve cüzdan dosyalarını, zcashd `wallet.dat` öğelerini ve bağımsız Sapling genişletilmiş harcama anahtarlarını okur; bunlardan şeffaf, Sapling ve Orchard fonlarını kurtarır. 2.0.0 sürümünden itibaren Sprout fonlarını artık taramıyor veya harcamıyor: bir cüzdan dosyasında Sprout kayıtları bulunduğunda Argos bunları tanımlar, NU7 kısıtlamasını açıklar ve diğer anahtarları kurtarır. Argos günlük kullanım için bir cüzdan değil, kurtarma aracıdır: kaynak materyali yerel olarak inceleyin, tarayın ve ardından fonları kontrolünüzdeki bakımı sürdürülen bir cüzdana süpürün.

Least Authority [denetimden geçirdi](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf). Kurtarma işleminin kendisi ücretsizdir. Süpürme sırasında Sovright için isteğe bağlı bir bağış seçeneği çıkabilir.

> **Kurtarma ifadesini asla bir web sitesine yazmayın.** Argos sitesi yalnızca indirme sayfası ve [kullanıcı kılavuzudur](https://argos.sovright.com/guide.html). Anahtarlar, imzalı masaüstü uygulamasında kalır. Doğrulama, BIP-39 sağlama toplamına göre yerel olarak yapılır. Tarama başlayınca kurtarma ifadesi alanı temizlenir. “Fonlarınızı kurtarmanıza yardım etmek” için bu ifadeyi isteyen herkes sizi dolandırmaya çalışıyordur.

### Argos uygulamasını açmadan önce

1. Masaüstü uygulamasını [resmî Argos sitesinden](https://argos.sovright.com) veya [GitHub sürümler sayfasından](https://github.com/sovright/argos/releases) indirin. Yayımlandıklarında sağlama toplamlarını veya imzaları doğrulayın.
2. **Argos 2.0.0 veya sonraki bir sürümünü** kullanın. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 Kasım 2026), işlem dalı seçimi, sona erme ve korumalı işlem sınırları dâhil olmak üzere NU7 için konsensüs takvimini günceller ve büyük süpürme işlemlerini gruplara böler. 1.6.1 ve önceki sürümlerin kullanıcıları, yeni bir süpürme yapmadan önce güncelleme yapmalıdır. Daha eski bir sürümde kurtarma kesintiye uğradıysa orijinal cüzdanı ve eski kurtarma verilerini saklayın: güncelleme, eski imzalı işlemleri geçerli kılmaz. Kaydedilmiş işlem durumunu kontrol edin, ardından yeniden tarama yapıp tekrar süpürmeden önce öneriyi inceleyin.
3. Güvendiğiniz bir bilgisayarda çalışın. Tam disk şifrelemesi kullanmanız önerilir. Kurtarma ifadesi, parola veya harcama anahtarı görünürken ekranınızı paylaşmayın.
4. Kontrolünüzdeki, bakımı sürdürülen bir cüzdandan hazır bir Birleşik Adres edinin; örneğin [ZODL](https://zodl.com/). Adresi Argos içine yapıştırmadan önce o cüzdanda doğrulayın.

### Kurtarma ifadesiyle kurtarma

1. Argos uygulamasını açın ve **I have my 24-word seed phrase** seçeneğini seçin. Kurtarma ifadesiyle kurtarma için cüzdan dosyası gerekmez.
2. İfadeyi yapıştırıp **Validate seed** düğmesine tıklayın. İfadenin geçerli olduğu belirtilirse devam edin.
3. **Birthday block height** değerini veya cüzdanın oluşturulduğu zamana ilişkin en yakın tahmini girin. Daha önceki bir yükseklik daha yavaştır, ancak geç bir tahminde bulunmaktan daha güvenlidir.
4. Sunucu kontrollerinde mevcut sunucu ayarını kullanın veya lightwalletd URL'lerini girin. Virgülle ayrılan URL'ler sırayla denenir. Herkese açık örnekler:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Birleşik Adresi hedef alanına yapıştırın.
6. **start scan** düğmesine tıklayın. Başlangıç yüksekliğine bağlı olarak tarama birkaç dakika veya birkaç gün sürebilir. Aynı çalışma alanını kapatıp yeniden açabilirsiniz; tarama kaldığı yerden devam eder.
7. Tarama tamamlanınca bakiyeleri, ücret tahminini ve hedefi inceleyip **sweep** düğmesine tıklayın.

Süpürme işlemini ağa yayınlamak geri alınamaz. İlgili tüm havuzlar süpürülüp hedef cüzdanda beklenen fonlar görünene kadar orijinal cüzdan dosyasını saklayın. Kurtarma tamamlandığında eski sırları yeni işlemlerde kullanmayı sürdürmek yerine kullanımdan kaldırın.

### Cüzdan dosyaları ve bağımsız anahtarlar

Hoş geldiniz ekranında, **Bir cüzdan dosyam var** seçeneği Zecwallet Lite dosyasını, bir zcashd `wallet.dat` öğesini veya bağımsız Sapling genişletilmiş harcama anahtarlarını kapsar. Bağımsız Sprout harcama anahtarları artık içe aktarılamaz (bkz. [Sprout notları](#sprout-notes)).

Argos, cüzdan dosyalarını değiştirmeden okur. Cüzdan şifreliyse istendiğinde parolayı girin; parola bellekte kullanılır ve diske yazılmaz. Taramayı başlatmadan önce şeffaf, Sapling ve Sprout anahtar sayılarını inceleyin.

Görüntüleme anahtarları harcamaya yetki veremediği için süpürme amacıyla kabul edilmez.

### Sprout notları

Argos 1.x, Sprout notlarını tarayıp bunları Sapling içine süpürebiliyordu. NU7, Sprout fonlarını harcayabilen tek biçim olan 4. sürüm işlemlerine izin vermediği için [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) sürümü Sprout tarama ve harcama özelliklerini kaldırdı. Cüzdan içe aktarma işlemi, desteklenen anahtarları kurtarırken Sprout kayıtlarını hâlâ tanımlar ve kısıtlamayı açıklar.

Sprout fonlarınız varsa `wallet.dat` öğesini, Sprout harcama anahtarını ve eski bir Argos tarafından yazılmış, harcamaya izin veren tüm kontrol noktalarını saklayın. ZIP 2003, Sprout fonlarını yakmaz ve gelecekte bir kurtarma yöntemi geliştirilmesi olasılığını açık bırakır; ancak böyle bir yöntem planlanmıyor.

## Kurtarılan fonlar ve Ironwood havuzu

Ironwood (NU6.3) yükseltmesi 28 Temmuz 2026'da etkinleştirildiğinden beri Orchard havuzu yalnızca harcama için kullanılabilir. Havuzuna yeni değer giremez ve mevcut değer turnike üzerinden Ironwood'ya çıkar.

Kurtarılan fonlarınız Orchard içindeyse, onları **mevcut bir cüzdanın yerleşik taşıma akışını** kullanarak Ironwood'ya taşıyın. Orchard, NU6.3'ten sonra yalnızca çıkış için kullanılabilir.

Zkool 6.37.0, 12 Kasım 2026 itibarıyla günceldir ve Ironwood'ı destekler. 6.35.0 veya daha yeni bir sürüm kullanın: Daha eski sürümler NU7'ın Mainnet etkinleştirme yüksekliğini (3.543.405 numaralı blok) bilmediğinden, işlem oluştururken NU7 öncesi kuralları kullanır ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Bu taşıma tasarımı gizliliğe odaklanır, ancak ZIP 318 uyumluluğunu kanıtlamakla aynı şey değildir. Diğer güncel cüzdanlar, ZIP 318 tarzında aşamalı taşıma kullanabilir. Elle bir miktar veya takvim belirlemek yerine, yüklü cüzdanınızın güncel taşıma ekranını ve sürüm notlarını izleyin.

Aşamalı taşıma birden fazla işlem gerektirebilir; bu nedenle toplam ücret, tek seferlik bir transferin ücretinden yüksek olabilir.

> **Taşıma miktarları herkese açıktır.** Değer turnikeden geçerken, gönderen ve alıcı korumalı kalmaya devam etse de miktar ve blok yüksekliği zincir üstünde görünür. Gizlilik önemliyse cüzdanın yerleşik özel/aşamalı taşıma politikasını kullanın; uygun durumlarda Tor veya başka bir güvenilir gizlilik katmanı gibi ağ düzeyinde gizlilik önlemlerinden yararlanın. Ağ gizliliği IP bağlantınızı gizleyebilir; herkese açık geçiş miktarını gizlemez.

## ZExCavator ile Derin Kurtarma

[ZExCavator](https://github.com/zingolabs/zexcavator), şu anda Zecwallet Lite cüzdan dosyalarına ve cüzdan biçimi taşımaya odaklanan, **geliştirme aşamasındaki** bir Zingo Labs kurtarma projesidir. README dosyası, ZeWIF desteği geliştirilmeye devam ederken fon kurtarmak isteyenleri **Zingolib** dışa aktarma seçeneğine yönlendiriyor.

Bunu varsayılan kurtarma yolu yerine ileri düzey, istisnai durumlara yönelik bir araç olarak değerlendirin. Olağan Zecwallet Lite kurtarma ifadeleri, cüzdan dosyaları, zcashd `wallet.dat` ve desteklenen bağımsız harcama anahtarları için önce Argos'ı deneyin. ZExCavator ile kurtarılan her şeyi kullanmadan önce bakımı sürdürülen bir cüzdanda doğrulayın.

## Kurtarma ifadeniz yoksa profesyonel kurtarma

Kurtarma ifadesi veya anahtar kayıpsa, kendi barındırdığınız bir geri yükleme işlemini başlatamazsınız. Bu durumda olan bazı kişiler, unutulan parolalar, donanım arızaları veya okunamayan diskler için profesyonel kurtarma firmalarından yardım alıyor.

Bu yol, hâlâ elinizde olan bir kurtarma ifadesini geri yüklemekle aynı şey değildir. Elinizde çalışan bir kurtarma ifadesi varsa, onu sizin için “kurtarmayı” teklif eden hiç kimseye vermeyin. Bu hizmetin dolandırıcılık amaçlı olan örnekleri yaygındır.

[Unciphered](https://unciphered.com), bu işi kendi bünyesinde yapan ve Wired gibi yayınlarda yer almış firmalardan biridir. Genel bir kripto kurtarma hizmeti sunar, Zcash'a özel bir araç değildir ve bu hizmet için ücret alır. ZecHub hiçbir kurtarma firmasını onaylamaz. Bu yolu seçerseniz, resmi alan adını kendiniz doğrulayın ve size önce doğrudan mesaj atan herkesi dolandırıcı kabul edin.

Hâlâ çalışan bir kurtarma ifadeniz veya harcama anahtarınız varsa, bunun yerine kendi makinenizde Zkool veya Argos gibi kendi barındırdığınız bir kurtarma yolunu kullanın.

## YWallet artık bakımı yapılmıyor

YWallet uzun süre bu sayfada önerilen kurtarma aracıydı ve eski kılavuzların çoğu hâlâ ona yönlendiriyor.

Geliştiricisi artık Ironwood güncellemesinden bu yana YWallet uygulamasının Zcash desteği sunmadığını belirtiyor ve Zcash kullanıcılarını bakımı sürdürülen devam ürünü **Zkool**’a yönlendiriyor. Eski YWallet kurtarma ifadesi/anahtar materyalini koruyun, ancak YWallet içinde yeni bir Zcash geçişi başlatmayın.

YWallet kaynağından Zcash kurtarma verileriniz zaten varsa, yukarıda açıklanan desteklenen kurtarma ifadesi/anahtar yolunu kullanarak bunları Zkool içinde geri yükleyin.

## İlgili sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangilerinin bakımının yapıldığı ve Ironwood hazırlık durumu; buna Argos da dahil
- [Ironwood](/zcash-tech/ironwood) - yükseltmenin neleri değiştirdiği ve fonların neden taşındığı
- [Memolar](/using-zcash/memos) - şifrelenmiş memoların nasıl çalıştığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama yetkisi olmadan salt okunur erişim
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - lightwalletd Argos'nın kullanabileceği herkese açık uç noktalar
- [Argos kullanıcı rehberi](https://argos.sovright.com/guide.html) - Sovright'ın resmî adım adım rehberi
- [Naomi Brockwell’in kurtarma araçları üzerine yazısı](https://x.com/naomibrockwell/status/2079146521405333526) - Argos adım adım rehberi ve profesyonel kurtarma hakkında bir not
