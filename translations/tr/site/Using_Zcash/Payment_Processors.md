<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Payment İşlemcileri

Bir satıcı olarak ZEC kabul etmenin yan yana karşılaştırılmış sekiz yolu. Her biri **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik odaklı coin desteği sık değiştiğinden, entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En fazla gizlilik ve denetim için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalı ve açık kaynaklıdır; paranızı sizin adınıza tutmaz.

Ödemeleri çevrimiçi değil de bir dükkânda almak için **Flexa** kullanın.

Şeffaf ödemeler sizin için uygunsa barındırılan bir ağ geçidi olarak **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki kaydındaki tarihli bildirime bakın), bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf adresleri destekleyen bir işlemci, her ödemenin tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan ve gözetimsiz olan herhangi bir işlemciye görüntüleme anahtarınızı verirsiniz; böylece şirket, paranızı harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Bu sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka ucu tüm uç noktalarda HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkinlik gösterdi; yine de güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[

### Kartlar nasıl okunmalı

- **Saklama**, işlemcinin ZEC cüzdanınızı tutup tutmadığını belirtir. Gözetimsiz olması, paranın denetiminizdeki bir cüzdana gittiği anlamına gelir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarların ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, yazılımı arada bir şirket olmadan kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamamışsa, tahminde bulunmak yerine kayıtta “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” ile aynı anlama gelmez.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay için yalnızca görüntüleme amaçlı bir anahtar verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet paranızı hiç tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard desteklenir. Sapling veya şeffaf destek yoktur; ancak depo README dosyasında Sapling adı geçer.

Ödeme başına %1 ücret alınır; kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tamamı açık kaynaklıdır ve SQLite ile Rust ikilisi ya da Docker imajı olarak kullanılabilir. KYC gerekmez ve alıcıların hesap açması gerekmez.

Entegrasyon seçenekleri arasında Shopify, WooCommerce, REST API’si, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze kullanım için QR bulunur.

Dikkate almanız gereken iki konu var. Hizmet Şubat 2026’da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda işletmeci görüntüleme anahtarınızı tutar, dolayısıyla ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesindir; bu nedenle para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server, açık kaynaklı ve kendi sunucunuzda barındırabileceğiniz bir kripto para ödeme işlemcisidir.*

Paranın kimde kaldığı açısından en güçlü seçenektir. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır; tohum veya gizli anahtar tutmaz. Bu nedenle sunucunun güvenliği ihlal edilse bile paranız harcanamaz.

Yalnızca korumalı adresleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf adresler için alternatif yoktur; bu nedenle böyle bir desteğe güvenerek plan yapmayın.

Kurulum için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılmış görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar; isterseniz Zebra ve lightwalletd yazılımlarını kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir örnekteki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle ortak kullanılan bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdan desteği üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi satıcılar için ücretsiz, kendi sunucunuzda barındırabileceğiniz bir Zcash payment işlemcisi; Docker kapsayıcısı olarak çalıştırılır veya Rust crate’i olarak uygulamaya gömülür.*

Kendi uygulamasında gerçek ödemeler için de kullanan Andrew Arnott tarafından geliştirilmiş ücretsiz, açık kaynaklı (MIT) bir işlemci.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ama harcayamaz; bu nedenle sunucunun güvenliği ihlal edilse bile paranız taşınamaz. Anahtar kendi sunucunuzda kalır, dolayısıyla hiçbir şirket ödemelerinizi göremez.

Her ödeme sayfasında Sapling ve Orchard alıcılarını içeren yeni bir Birleşik Adres kullanılır; şeffaf alıcı bulunmaz. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

Yalnızca kendi sunucunuzda barındırabilirsiniz: tek bir Docker kapsayıcısı ya da hâlihazırda çalıştırdığınız bir uygulamanın içine eklenen Rust crate’i olarak. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; dolayısıyla tam düğüme ihtiyacınız olmaz.

Kurulum için eklenti değil, kod gerekir. Siteniz ödeme sırasında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de imzalı web kancaları üzerinden para geldiğinde sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; bu nedenle sitenizin kodunu denetleyebilmeniz ya da bunu yapabilen bir geliştiriciyle çalışmanız gerekir.

Dikkate almanız gerekenler: Hizmet yenidir. Depo Haziran 2026’da oluşturulmuş, npm istemcisi 0.1 sürümünde kalmış, henüz etiketli sürüm yayımlanmamış ve güvenlik denetimi yayımlanmamıştır. API’nin kendi oturum açma mekanizması yoktur; bu nedenle onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, üçüncü taraflar olmadan müşterinizle aranızda doğrudan çalışan bir elektronik ödeme platformudur.*

Tarayıcıda çalıştırdığınız bir kasa uygulamasıdır; dizüstü bilgisayarınızı, tabletinizi veya telefonunuzu ödeme noktasına dönüştürür. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirilmiş ve Zcash Community Grants tarafından finanse edilmiştir; bu finansman zcashd sürümünden Zebra sürümüne geçişi de kapsar.

Para, müşteriden doğrudan cüzdanınıza gider; arada kimse bulunmaz.

Korumalı ödemeleri destekler; Birleşik Adresler üzerinden Sapling ve Orchard adreslerini kapsar ve ZIP 321’e uyar. Güncel kaynaklarda şeffaf adresleri işlediğine dair bilgi bulunmadığından bu sayfada artık böyle bir iddia yer almıyor.

Gerçek anlamda kendi sunucunuzda barındıramazsınız. ZGo, Zcash altyapısını sizin için çalıştırır ve kurulum kılavuzu yayımlamaz. Kaynak kodu geliştiricinin kendi Git sunucusunda herkese açıktır, ancak çoğu kişinin bulduğu GitLab kopyası 2022’den kalma eski bir yansıdır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturum gerekir. Ancak fiyatlandırma sayfasına şu anda ulaşılamadığından burada fiyat belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin Zcash dahil dijital varlıkları, kendi kendine saklama yapılan bir cüzdandan mağazalarda harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme ağ geçidi değildir; bu nedenle burada listelenen diğer seçeneklerin yerine geçmez. Müşteri, Zodl gibi Flexa özellikli bir cüzdan açar, tek kullanımlık kodu gösterir ve mağaza kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri, ödeme anına kadar coinlerini kendi cüzdanında tutar. Satıcı olarak siz ZEC almazsınız. Flexa, seçtiğiniz para biriminde sizinle ödeme hesabını kapatır; böylece kripto tarafını o yönetir.

Flexa tarafından yayımlanan duyuru, Zcash entegrasyonunu korumalı ZEC ile ödeme yapma seçeneği olarak tanımlar. Flexa'nin hangi adres türüne ödeme yaptığı hiçbir yerde yayımlanmamıştır.

Dönüştürme ve saklama dahil olmak üzere ödeme başına ücret %1’dir.

Hizmet Amerika Birleşik Devletleri’nde ve Temmuz 2026’dan bu yana 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC’nin Avrupa’da harcanıp harcanamayacağı belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, satıcıların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme ağ geçididir.*

Korumalı adres desteği yoktur. Belgeleri, Zcash için şeffaf bir adres belirlemenizi söyler ve bu şekilde özellikle belirtilen tek coin ZEC’dir. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS sayfasında parayı saklamadıkları ve özel anahtarları hiçbir zaman tutmadıkları belirtilir. İsteğe bağlı bir saklama bakiyesi vardır; emin olmanız gerekiyorsa hesap ayarlarınızı kontrol edin.

Tek seferlik ödemelerde ücret %0,5; çoklu para birimi, sabit kur veya “ücreti kullanıcı öder” seçeneklerinde %1’dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteği listeleyen bir kripto para ödeme ağ geçididir. Ödeme işlemleri şu anda askıdadır; yukarıdaki tarihli bildirime bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026 tarihinde kontrol edildi.** Plisio [ana sayfasında](https://plisio.net/), hizmeti yeniden başlatma çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığı yazıyor. Para göndermeden önce sağlayıcıya danışın. Zcash’e özel sayfa şu anda 404 hatası veriyor; bu, ZEC’nin listeden çıkarıldığını göstermez. Aşağıdaki ücret, saklama ve adres desteği bilgileri en son 29 Temmuz 2026’da incelendi ve yeniden doğrulanmadı.

Hizmeti gözetimli kabul edin. Plisio’nin pazarlama materyalleri gözetimsiz olduğunu söylese de kendi yardım sayfaları platformda tutulan bakiyelerden, soğuk depolamadan ve para çekme sürecinden bahsediyor. Gözetimsiz olduğu iddiası doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmediğinden, aksi doğrulanana kadar şeffaf adres kullandığını varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API %0,5, White Label ise %1,5 ücrete tabidir. White Label, hizmetin kendi sunucunuzda barındırılması değil, onların barındırdığı hizmetin yeniden markalanmış sürümüdür.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulmasının nedeni bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler, Binance Pay cüzdanları arasında zincir dışı taşınır ve doğrulanmış bir Binance hesabına ihtiyacınız vardır.

Cüzdandan cüzdana transferler ücretsizdir. Satıcı ödemelerinden %0,8, en fazla 5 USD ücret alınır; Mini Program satıcıları ise %1 öder.

Hizmete güvenmeden önce bulunduğunuz yerde kullanılabildiğini kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmaz; ZEC 2023’ten bu yana Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır ve EEA’daki hizmet MiCA kapsamında aksaklığa uğramıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu iki sağlayıcı daha önce burada listeleniyordu. Her iki sağlayıcının güncel para birimi listesi 29 Temmuz 2026’da kontrol edildi ve Zcash ikisinde de artık yer almıyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC’i listelemiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC’i listelemiyor. Listeden çıkarıldığı duyurulmadığından nedeni ve tarihi bilinmiyor.

Sağlayıcılardan biri Zcash’i yeniden desteklemeye başlarsa, güncel doğrulama tarihiyle tekrar ekleyin.

## Bu sayfanın doğruluğunu koruma

Gizlilik odaklı coin desteği değişkenlik gösterir; bu nedenle bu sayfanın doğruluğu son kontrol tarihine bağlıdır. İncelerken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Yukarıda çıkarılan iki işlemci için üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekler” ifadesi genellikle yalnızca şeffaf adreslerin desteklendiği anlamına gelir.
3. Tablodaki ve sağlayıcının kendi bölümündeki doğrulama tarihini güncelleyin.
