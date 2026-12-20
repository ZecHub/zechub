<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Payment Ödeme İşlemcileri

Tüccar olarak ZEC kabul etmenin yan yana karşılaştırılmış sekiz yolu. Her biri, **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik coinlerine yönelik destek sık değiştiğinden entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En fazla gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalıdır, açık kaynaklıdır ve sizin adınıza fon tutmaz.

Çevrimiçi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemeleri kabul edebileceğiniz barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki girişinde tarihli bildirime bakın), bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulamakta fayda var: yalnızca şeffaf ödemeleri işleyen bir işlemci, her ödeme tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan gözetimsiz herhangi bir işlemcide görüntüleme anahtarınızı verirsiniz; böylece şirket, harcama yapamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Bu sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka uç, tüm uç noktalarda HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkindi; yine de ona güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[

### Kartları okuma

- **Saklama**, işlemcinin ZEC varlıklarınızı tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların kontrol ettiğiniz bir cüzdana gitmesi demektir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarların ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, arada bir şirket olmadan yazılımı kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Tüccar ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamadığında, tahminde bulunmak yerine ilgili girişte “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” demekle aynı değildir.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay yalnızca görüntüleme amaçlı bir anahtar verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet hiçbir zaman fon tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard. Sapling veya şeffaf destek yoktur, ancak depo README dosyasında Sapling adı geçer.

Ödeme başına %1 ücret alınır; kendiniz çalıştırırsanız hiç ücret ödemezsiniz. Tamamı açık kaynaklıdır; SQLite kullanan bir Rust ikilisi veya Docker imajı olarak çalıştırılabilir. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyonlar Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze QR kodunu kapsar.

Dikkate almanız gereken iki nokta var. Şubat 2026’da kullanıma sunuldu ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda işletmeci görüntüleme anahtarınızı tutar ve ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesindir; bu nedenle para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server, açık kaynaklı, kendi sunucunuzda barındırılan bir kripto para ödeme işlemcisidir.*

Varlıkların saklanması açısından en güçlü seçenektir. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır; seed veya gizli anahtar tutmaz. Bu nedenle ele geçirilmiş bir sunucu bile paranızı harcayamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf seçenek yoktur, bu nedenle buna güvenerek plan yapmayın.

Kurmak için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar veya Zebra ve lightwalletd yazılımlarını kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir sınırlama: Eklenti, bir örnekteki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağazaya özel cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi tüccarlar için ücretsiz, kendi sunucunuzda barındırılan bir Zcash payment işlemcisi; Docker kapsayıcısı olarak çalışır veya Rust paketi olarak uygulamaya eklenir.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemcidir. Arnott bu işlemciyi kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ama harcama yapamaz; bu nedenle ele geçirilmiş bir sunucu bile fonlarınızı aktaramaz. Anahtar kendi sunucunuzda kalır, dolayısıyla hiçbir şirket ödemelerinizi göremez.

Her ödeme sayfasında Sapling ve Orchard alıcılarını içeren, şeffaf alıcısı olmayan yeni bir birleşik adres kullanılır. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım ölçümü yoktur. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

Yalnızca kendi sunucunuzda barındırılabilir: tek bir Docker kapsayıcısı ya da çalıştırdığınız bir uygulamanın içine eklenen bir Rust paketi olarak. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüme ihtiyacınız olmaz.

Kurulumu bir eklenti değil, kod gerektirir. Siteniz ödeme sırasında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de imzalı web kancalarıyla para ulaştığında sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve kopyalayabileceğiniz açık kaynaklı bir [demo store](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; dolayısıyla sitenizin kodunu kontrol edebilmeniz ya da bunu yapabilecek bir geliştiriciye sahip olmanız gerekir.

Dikkate almanız gereken noktalar var. Yenidir: depo Haziran 2026’da oluşturulmuş, npm istemcisi 0.1 sürümündedir, henüz etiketlenmiş sürüm yoktur ve yayımlanmış bir güvenlik denetimi bulunmamaktadır. Kendi API’sinde oturum açma özelliği olmadığından onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, üçüncü taraf olmadan müşteriniz ile aranızda doğrudan ödeme sağlayan elektronik bir ödeme platformudur.*

Tarayıcıda çalıştırdığınız bir kasa sistemi sayesinde dizüstü bilgisayar, tablet veya telefon ödeme noktasına dönüşür. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirilmiş ve Zcash Community Grants tarafından finanse edilmiştir; zcashd sürümünden Zebra sürümüne geçiş de bu kapsamdaydı.

Fonlar müşteriden doğrudan cüzdanınıza gider; arada kimse olmaz.

Korumalı ödemeleri destekler; Birleşik Adresler üzerinden Sapling ve Orchard kapsamındadır ve ZIP 321 standardını izler. Güncel hiçbir kaynak şeffaf adresleri işlediğini belirtmediğinden bu sayfa artık böyle bir iddiada bulunmuyor.

Gerçek anlamda kendi sunucunuzda barındıramazsınız. ZGo, Zcash altyapısını sizin için çalıştırır ve dağıtım kılavuzu yayımlamamıştır. Kaynak kodu geliştiricinin kendi Git sunucusunda herkese açıktır; ancak genellikle bulunan GitLab kopyası, 2022’den kalma güncelliğini yitirmiş bir yansımadır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda ulaşılamadığından burada fiyat belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin Zcash dahil dijital varlıkları, gözetimin kendilerinde olduğu bir cüzdanla perakende satış noktalarında harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme ağ geçidi değildir; dolayısıyla buradaki diğer seçeneklerle aynı işi görmez. Müşteri, Zodl gibi Flexa destekli bir cüzdanı açar, tek kullanımlık bir kod gösterir ve mağaza kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri, ödeme anına kadar kendi coinlerini elinde tutar. Tüccar olarak siz ZEC almazsınız. Flexa, size seçtiğiniz para biriminde ödeme yapar; böylece kripto tarafını onlar yönetir.

Flexa tarafından yapılan duyuruda Zcash entegrasyonunun korumalı ZEC ile ödeme sağladığı belirtiliyor. Flexa varlıkları hangi adres türüne yatırdığı hiçbir yerde yayımlanmamış.

Ödeme başına ücret %1’dir; dönüştürme ve saklama ek ücret alınmadan sunulur.

Amerika Birleşik Devletleri’nde ve Temmuz 2026’dan beri 37 SEPA ülkesi ve bölgesinde çalışır. Özellikle ZEC varlıklarının Avrupa’da harcanıp harcanamayacağı belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, tüccarların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme ağ geçididir.*

Korumalı destek yoktur. Belgeleri, Zcash için şeffaf bir adres belirlemenizi söyler ve ZEC bu şekilde özellikle belirtilen tek coindir. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS bölümünde fonları saklamadıklarını ve özel anahtarları hiçbir zaman tutmadıklarını söylüyorlar. İsteğe bağlı bir saklama bakiyesi bulunur; emin olmak istiyorsanız hesap ayarlarınızı kontrol edin.

Doğrudan ödeme için ücret %0,5; çoklu para birimi, sabit kur veya “kullanıcı tarafından ödenen ücret” seçeneklerinde ise %1’dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteği listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıdadır; yukarıdaki tarihli bildirime bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026 tarihinde kontrol edildi.** Plisio [ana sayfasında](https://plisio.net/), kurtarma çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığı belirtiliyor. Fon göndermeden önce sağlayıcıya danışın. Zcash için özel sayfa şu anda 404 hatası veriyor; bu, ZEC listesinden çıkarıldığını göstermez. Aşağıdaki ücret, saklama ve adres desteği bilgileri en son 29 Temmuz 2026’da incelendi ve yeniden doğrulanmadı.

Bunu gözetimli kabul edin. Plisio pazarlama materyallerinde hizmet gözetimsiz olarak tanımlansa da kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk saklama ve para çekme süreci açıklanıyor. Gözetimsiz olduğu doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API’nin ücreti %0,5, White Label’ın ücreti %1,5’tir. White Label, kendi sunucunuzda barındırma değil, onların barındırılan hizmetinin yeniden markalanmış sürümüdür.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC varlıklarını reddeder. TEX adreslerinin oluşturulma nedeni bu ret kararıdır.

Tamamen gözetimlidir. Ödemeler Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabı gerekir.

Cüzdandan cüzdana transferler ücretsizdir. Tüccar ödemelerinden %0,8, en fazla 5 USD alınır; Mini Program tüccarları ise %1 öder.

Ona güvenmeden önce bulunduğunuz yerde kullanılabilir olup olmadığını kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmaz; ZEC ise 2023’ten beri Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır. MiCA kapsamında AEA’daki hizmet de kesintiye uğramıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu ikisi daha önce burada listelenmişti. Her iki sağlayıcının güncel para birimi listesi 29 Temmuz 2026’da kontrol edildi ve Zcash ikisinde de artık yok.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC varlığını listelemiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC varlığını listelemiyor. Listeden çıkarıldığı duyurulmadığından nedeni ve tarihi bilinmiyor.

İkisinden biri Zcash varlığını yeniden kabul etmeye başlarsa, yeni bir doğrulama tarihiyle tekrar ekleyin.

## Bu sayfanın doğruluğunu koruma

Gizlilik coinlerine yönelik destek değişebiliyor; bu nedenle sayfanın doğruluğu son kontrolün ne zaman yapıldığına bağlıdır. Sayfayı gözden geçirirken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Üçüncü taraf listeleri, yukarıda kaldırılan iki işlemci için güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekliyor” ifadesi genellikle yalnızca şeffaf adreslerin desteklendiği anlamına gelir.
3. Doğrulama tarihini tabloda ve ilgili sağlayıcının bölümünde güncelleyin.
