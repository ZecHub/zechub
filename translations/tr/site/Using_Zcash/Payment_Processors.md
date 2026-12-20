<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Zcash Payment İşlemcileri

Bir satıcı olarak ZEC kabul etmenin yan yana karşılaştırılmış 8 yolu. Her biri **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik odaklı coin desteği sık değiştiğinden entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En yüksek gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalıdır, açık kaynaklıdır ve sizin adınıza fon tutmaz.

Çevrimiçi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki girişindeki tarihli duyuruya bakın); bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödeme tutarını ve adresini blokzincirde yayımlar. Ayrıca gözetimsiz herhangi bir barındırılan işlemciye görüntüleme anahtarınızı verirsiniz; böylece şirket, fonları harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Bu sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka ucu tüm uç noktalarda HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkinlik gösterdi; ancak güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[

### Kartları okuma

- **Gözetim**, işlemcinin ZEC fonlarınızı tutup tutmadığını belirtir. Gözetimsiz olması, fonların kontrol ettiğiniz bir cüzdana gittiği anlamına gelir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarın ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucusunda barındırma**, arada şirket olmadan yazılımı kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Sağlayıcı bir bilgiyi yayımlamamışsa, tahmin yürütmek yerine girişte “”belirtilmemiş”” veya “”belgelenmemiş”” yazar. Bu, “”yok”” ile aynı şey değildir.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay yalnızca görüntüleme anahtarı verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet fonları asla tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard desteklenir. Depoda README dosyasında Sapling adı geçse de Sapling veya şeffaf destek yoktur.

Ödeme başına %1 ücret alınır; kendiniz çalıştırırsanız hiç ücret ödemezsiniz. Tamamı açık kaynaklıdır; SQLite ile bir Rust ikilisi veya Docker görüntüsü olarak kullanılabilir. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyonlar Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze QR’ı kapsar.

Dikkate almanız gereken iki nokta var. Hizmet Şubat 2026’da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda operatör görüntüleme anahtarınızı tuttuğundan ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu ortadan kaldırır. Korumalı ödemeler ayrıca kesindir; bu nedenle iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server, açık kaynaklı ve kendi sunucunuzda barındırabileceğiniz bir kripto para ödeme işlemcisidir.*

Gözetim açısından en güçlü seçenektir. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır; kurtarma ifadesi veya gizli anahtar tutmaz. Bu nedenle sunucu ele geçirilse bile paranız harcanamaz.

Yalnızca korumalı adresleri destekler: Sapling, Orchard ve Birleşik Adresler. Şeffaf adres desteği yoktur; bu yüzden böyle bir destek olacağını varsaymayın.

Kurulum için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzaktaki bir lightwalletd ile iletişim kurar; isterseniz Zebra ve lightwalletd bileşenlerini kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir kurulumdaki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi satıcılar için ücretsiz, kendi sunucunuzda barındırabileceğiniz bir Zcash payment işlemci; Docker kapsayıcısı olarak çalıştırılabilir veya Rust crate’i olarak uygulamanıza eklenebilir.*

Andrew Arnott tarafından geliştirilen, ücretsiz ve açık kaynaklı (MIT) bir işlemcidir. Arnott, kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ama harcayamaz; dolayısıyla sunucu ele geçirilse bile fonlarınız taşınamaz. Anahtar kendi sunucunuzda kalır ve hiçbir şirket ödemelerinizi göremez.

Her ödeme sayfası, Sapling ve Orchard alıcıları olan, şeffaf alıcısı bulunmayan yeni bir birleşik adres oluşturur. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap ve kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

Yalnızca kendi sunucunuzda barındırılabilir: tek bir Docker kapsayıcısı ya da çalıştırdığınız bir uygulamanın içinde Rust crate’i olarak. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; tam düğüme ihtiyacınız olmaz.

Kurulum için eklenti değil, kod gerekir. Siteniz ödeme sırasında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de imzalı webhook’lar aracılığıyla para ulaştığında sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; bu nedenle sitenizin kodunu kontrol edebilmeniz veya bu kontrole sahip bir geliştiriciyle çalışmanız gerekir.

Dikkate almanız gerekenler: Yeni bir projedir. Depo Haziran 2026’da oluşturuldu, npm istemcisi 0.1 sürümünde, henüz etiketlenmiş bir sürüm yok ve yayımlanmış bir güvenlik denetimi bulunmuyor. API’nin kendi oturum açma sistemi olmadığından özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, müşterinizden doğrudan size, üçüncü taraf olmadan ödeme alınmasını sağlayan bir elektronik ödeme platformudur.*

Tarayıcıda çalışan bir kasadır; böylece dizüstü bilgisayar, tablet veya telefon ödeme noktası hâline gelir. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirilmiş ve Zcash Community Grants tarafından finanse edilmiştir; zcashd’den Zebra’e geçiş de bu finansman kapsamındadır.

Fonlar müşteriden doğrudan cüzdanınıza gider; arada kimse olmaz.

ZIP 321 standardını izler ve Birleşik Adresler üzerinden Sapling ile Orchard desteği sunar. Güncel hiçbir kaynak şeffaf adresleri işlediğini söylemiyor; bu nedenle bu sayfa artık böyle bir iddiada bulunmuyor.

Gerçek anlamda kendi sunucunuzda barındıramazsınız. ZGo sizin için Zcash altyapısını çalıştırır ve bir dağıtım kılavuzu yayımlamamıştır. Kaynak kodu geliştiricinin kendi Git sunucusunda herkese açıktır; ancak insanların genellikle bulduğu GitLab kopyası, 2022’den kalma güncelliğini yitirmiş bir aynadır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturum gerektirir. Ancak fiyatlandırma sayfasına şu anda erişilemediği için burada fiyat belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin Zcash dâhil dijital varlıkları, kendi gözetimlerindeki bir cüzdandan perakende satış noktalarında harcamalarını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme ağ geçidi değildir; bu nedenle buradaki diğer seçeneklerin yerine kullanılamaz. Müşteri, Zodl gibi Flexa destekli bir cüzdanı açar, tek kullanımlık bir kod gösterir ve mağaza bu kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri, ödeme anına kadar kendi coin’lerini elinde tutar. Satıcı olarak siz hiçbir zaman ZEC almazsınız. Flexa ödemeyi seçtiğiniz para biriminde size aktarır; böylece kripto tarafını onlar yönetir.

Flexa tarafından yayımlanan duyuruda, Zcash entegrasyonunun korumalı ZEC ile ödeme yapılmasını sağladığı belirtiliyor. Flexa’nin ödemeleri hangi adres türüne aldığı hiçbir yerde yayımlanmamış.

Ödeme başına ücret %1’dir; dönüşüm ve gözetim ek ücrete tabi değildir.

ABD’de ve Temmuz 2026’dan bu yana 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC’nin Avrupa’da harcanıp harcanamayacağı belirtilmemiş.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, satıcıların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme ağ geçididir.*

Korumalı destek yoktur. Belgelerinde, Zcash için şeffaf bir adres belirlemeniz söylenir ve bu şekilde özellikle belirtilen tek coin ZEC’dir. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS’lerinde fonları saklamadıkları ve özel anahtarları hiçbir zaman tutmadıkları yazıyor. İsteğe bağlı bir gözetimli bakiye özelliği vardır; emin olmak istiyorsanız hesap ayarlarınızı kontrol edin.

Doğrudan ödemelerde ücret %0,5; çoklu para birimi, sabit kur veya “”ücreti kullanıcı öder”” ödemelerinde ise %1’dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteği listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıya alınmıştır; yukarıdaki tarihli duyuruya bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026’da kontrol edildi.** Plisio’in [ana sayfası](https://plisio.net/), hizmeti yeniden işler hâle getirme çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığını söylüyor. Fon göndermeden önce sağlayıcıya danışın. Zcash’e özel sayfa şu anda 404 hatası veriyor; bu, ZEC’in listeden çıkarıldığını kanıtlamaz. Aşağıdaki ücret, gözetim ve adres desteği bilgileri en son 29 Temmuz 2026’da incelendi ve yeniden doğrulanmadı.

Gözetimli olduğunu varsayın. Plisio’in tanıtım materyalleri gözetimsiz olduğunu söylüyor; ancak kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk depolama ve para çekme süreci anlatılıyor. Gözetimsiz olduğu doğrulanamadı.

Plisio, hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API %0,5, White Label ise %1,5 ücrete tabidir. White Label kendi sunucunuzda barındırma değil, barındırılan hizmetlerinin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlanan ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments desteği sunan bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulma nedeni de bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler Binance Pay cüzdanları arasında zincir dışı aktarılır ve doğrulanmış bir Binance hesabına ihtiyacınız vardır.

Cüzdandan cüzdana aktarımlar ücretsizdir. Satıcı ödemelerinin ücreti en fazla 5 USD olmak üzere %0,8’dir; Mini Program satıcıları %1 öder.

Hizmete güvenmeden önce bulunduğunuz yerde kullanılabilir olduğunu kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmuyor; ZEC ise 2023’ten bu yana Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarıldı. EEA’daki hizmet de MiCA kapsamında kesintiye uğradı.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu iki sağlayıcı daha önce burada listeleniyordu. Her iki sağlayıcının da güncel para birimi listesi 29 Temmuz 2026’da kontrol edildi ve Zcash ikisinden de kaldırılmış.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC listelemiyor; Zcash makalesi artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC listelemiyor. Listeden çıkarıldığı duyurulmadı; bu nedenle nedeni ve tarihi bilinmiyor.

Bu sağlayıcılardan biri Zcash’i yeniden kabul etmeye başlarsa, yeni bir doğrulama tarihiyle tekrar ekleyin.

## Bu sayfanın doğruluğunu koruma

Gizlilik odaklı coin desteği sık değişir; bu nedenle sayfanın doğruluğu son kontrolün ne kadar güncel olduğuna bağlıdır. Sayfayı incelerken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Üçüncü taraf listeleri, yukarıda çıkarılan iki işlemci için de güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “”Zcash destekler”” ifadesi genellikle yalnızca şeffaf adreslerin desteklendiği anlamına gelir.
3. Tablodaki ve ilgili sağlayıcının bölümündeki doğrulama tarihini güncelleyin.
