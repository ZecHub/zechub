<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Zcash Payment İşlemcileri

Tüccar olarak ZEC kabul etmenin yan yana karşılaştırılmış 8 yolu. Her biri **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik coin’lerine destek sık değiştiğinden, entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En yüksek gizlilik ve kontrol için **BTCPay Server**, kendi sunucunuzda barındırdığınız bir **CipherPay** veya sitenize biraz kod ekleyebiliyorsanız **Zcash Payment Service** kullanın. Üçü de korumalıdır, açık kaynaklıdır ve sizin adınıza fon tutmaz.

Çevrimiçi yerine bir mağazada ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki girdisindeki tarihli duyuruya bakın), bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulanması gereken bir nokta: Yalnızca şeffaf işlemleri destekleyen bir işlemci, her ödeme tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan gözetimsiz herhangi bir işlemciyle görüntüleme anahtarınızı paylaşırsınız; şirket bu sayede fonlarınızı harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu hizmeti kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** api.zgo.cash adresindeki ZGo arka uç, bu sayfa kontrol edilirken her uç noktada HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve projeyi sürdüren kişi bu ay toplulukta aktifti; yine de ona güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[

### Kartları nasıl okumalı

- **Emanet**, işlemcinin ZEC tutup tutmadığını belirtir. Gözetimsiz olması, fonların kontrol ettiğiniz bir cüzdana gitmesi anlamına gelir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarların ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, yazılımı arada bir şirket olmadan kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Tüccar ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini içermez.

Bir sağlayıcı bir bilgiyi yayımlamamışsa, tahminde bulunmak yerine girdide “”belirtilmemiş”” veya “”belgelenmemiş”” yazar. Bu, “”yok”” demekle aynı değildir.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay salt görüntüleme anahtarı verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet fon tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard. Sapling veya şeffaf destek yoktur; buna rağmen depodaki README dosyasında Sapling’ten bahsedilir.

Her ödeme için %1 ücret alınır; kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tamamı açık kaynaklıdır; SQLite ile Rust ikili dosyası veya Docker imajı olarak kullanılabilir. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyon seçenekleri arasında Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze QR kodu bulunur.

Dikkate almanız gereken iki nokta var. Hizmet Şubat 2026’da kullanıma sunuldu ve yayımlanmış bir güvenlik denetimi yok. Barındırılan pakette operatör görüntüleme anahtarınızı tutar ve ödemelerinizi görebilir. Hizmeti kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesindir; bu nedenle geri ödeme için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server açık kaynaklı, kendi sunucunuzda barındırılan bir kripto para ödeme işlemcisidir.*

Fonların korunması açısından en güçlü seçenektir. Cüzdan arka ucu salt görüntüleme amaçlıdır ve tohum ya da gizli anahtar tutmaz; bu nedenle sunucu ele geçirilse bile paranız harcanamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf ödeme seçeneği yoktur, bu nedenle buna güvenerek plan yapmayın.

Kurmak için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarına ihtiyacınız vardır. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar; isterseniz Zebra ve lightwalletd’ı kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir kurulumdaki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdan desteği üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi tüccarlar için ücretsiz, kendi sunucunuzda barındırılan bir Zcash payment işlemcisi; Docker kapsayıcısı olarak çalıştırılabilir veya Rust crate’i olarak uygulamaya gömülebilir.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemcidir. Andrew, kendi uygulamasında bunu gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin gelişini görebilir ancak harcama yapamaz; dolayısıyla sunucu ele geçirilse bile fonlarınızı aktaramaz. Anahtar kendi sunucunuzda kalır, böylece hiçbir şirket ödemelerinizi göremez.

Her ödeme adımında Sapling ve Orchard alıcılarını içeren yeni bir birleşik adres oluşturulur; şeffaf alıcı bulunmaz. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

Yalnızca kendi sunucunuzda barındırılır: tek bir Docker kapsayıcısı olarak ya da zaten çalıştırdığınız bir uygulamanın içine Rust crate’i olarak eklenebilir. Zinciri, seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüme ihtiyacınız yoktur.

Kurulumu eklenti değil, kod gerektirir. Ödeme adımında siteniz hizmetten bir ödeme adresi ve QR kodu ister; para geldiğinde hizmet, imzalı web kancaları aracılığıyla sitenize haber verir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; bu nedenle sitenizin kodunu kendiniz yönetmeniz veya bu yetkiye sahip bir geliştiriciyle çalışmanız gerekir.

Dikkate almanız gereken noktalar var. Hizmet yeni: depo Haziran 2026’da oluşturuldu, npm istemcisi 0.1 sürümünde, henüz etiketlenmiş sürümler yok ve yayımlanmış bir güvenlik denetimi bulunmuyor. API’nin kendi oturum açma sistemi yoktur; bu nedenle onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, geri ödeme için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, üçüncü taraflar araya girmeden müşterinizden doğrudan size ödeme sağlayan bir elektronik ödeme platformudur.*

Tarayıcıda çalıştırdığınız bir kasadır; dizüstü bilgisayarınızı, tabletinizi veya telefonunuzu ödeme noktasına dönüştürür. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirildi ve Zcash Community Grants tarafından finanse edildi; bu finansman zcashd’dan Zebra’a geçişi de kapsıyordu.

Fonlar müşteriden doğrudan cüzdanınıza gider; arada kimse olmaz.

Sapling ve Orchard’i Birleşik Adresler üzerinden destekleyerek korumalı ödeme sağlar ve ZIP 321’ı izler. Güncel hiçbir kaynak şeffaf adresleri işlediğini söylemiyor; bu nedenle bu sayfa artık bu yönde bir iddiada bulunmuyor.

Hizmeti gerçekten kendi sunucunuzda barındıramazsınız. ZGo sizin için Zcash altyapısını çalıştırır ve dağıtım kılavuzu yayımlamaz. Kaynak kodu, projeyi sürdüren kişinin kendi Git sunucusunda herkese açıktır; ancak insanların genellikle bulduğu GitLab kopyası, 2022’den kalma eski bir yansıdır.

Hizmet ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda erişilemediğinden burada bir ücret belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin Zcash dahil dijital varlıkları kendi gözetimlerindeki bir cüzdandan mağazalarda harcamalarını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme ağ geçidi değildir; bu nedenle burada sayılan diğer seçeneklerin yerine kullanılamaz. Müşteri, Flexa destekli bir cüzdanı (örneğin Zodl) açar, tek kullanımlık bir kod gösterir ve mağaza bu kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri ödeme anına kadar coin’lerini kendi cüzdanında tutar. Tüccar olarak siz ZEC almazsınız. Flexa size seçtiğiniz para biriminde ödeme yapar; böylece kripto tarafını onlar yönetir.

Flexa’ın kendi duyurusu, Zcash entegrasyonunu korumalı ZEC ile ödeme olarak tanımlar. Flexa’ın hangi adres türüne ödeme aldığı hiçbir yerde yayımlanmamış.

Her ödeme için dönüşüm ve gözetim ek ücret alınmadan sunulur; işlem ücreti %1’dir.

Hizmet ABD’de ve Temmuz 2026’dan beri 37 SEPA ülke ve bölgede çalışır. Özellikle ZEC’ün Avrupa’da harcanıp harcanamayacağı belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, tüccarların Zcash payments kabul etmesini ve kolayca bağış almasını sağlayan bir kripto ödeme ağ geçididir.*

Korumalı ödeme desteği yoktur. Belgelerinde Zcash için şeffaf bir adres belirlemeniz söylenir; bu şekilde özellikle belirtilen tek coin ZEC’dir. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS’lerinde fonları saklamadıklarını ve özel anahtarları hiçbir zaman tutmadıklarını söylüyorlar. İsteğe bağlı bir gözetimli bakiye de vardır; emin olmanız gerekiyorsa hesap ayarlarınızı kontrol edin.

Tek bir ödeme için ücret %0,5, çoklu para birimi, sabit kur veya “”ücreti kullanıcı öder”” ödemeleri için %1’dir; ağ ücretleri ayrıca alınır.

Yasaların yasakladığı yerler dışında dünya çapında kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteğini listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıya alınmıştır; yukarıdaki tarihli duyuruya bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026’da kontrol edildi.** Plisio’ın [ana sayfası](https://plisio.net/), hizmeti yeniden devreye alma çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığını söylüyor. Fon göndermeden önce sağlayıcıya danışın. Zcash’e özel sayfası şu anda 404 hatası veriyor; bu, ZEC’in listeden çıkarıldığını kanıtlamaz. Aşağıdaki ücret, gözetim ve adres desteği ayrıntıları son olarak 29 Temmuz 2026’da incelendi ve yeniden doğrulanmadı.

Gözetimli olduğunu varsayın. Plisio pazarlama materyallerinde hizmetin gözetimsiz olduğunu söylüyor, ancak kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk depolama ve para çekme süreci anlatılıyor. Gözetimsiz olduğu doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir, ağ geçidi ve API %0,5, White Label ise %1,5 ücretlidir. White Label, kendi sunucunuzda barındırma değil, hizmetin barındırılan sürümünün yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelere ilişkin bir liste yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC’i reddeder. TEX adreslerinin oluşturulma nedeni bu ret durumudur.

Tamamen gözetimlidir. Ödemeler, Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabına ihtiyacınız vardır.

Cüzdandan cüzdana transferler ücretsizdir; tüccar ödemelerinden %0,8, en fazla 5 USD alınır ve Mini Program tüccarları %1 öder.

Buna güvenmeden önce bulunduğunuz yerde kullanılabildiğini kontrol edin. Binance Pay bazı ülke ve sektörlerde sunulmaz; ZEC, 2023’ten beri Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır ve EEA’daki hizmet MiCA kapsamında kesintiye uğramıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu ikisi daha önce burada listeleniyordu. Her iki sağlayıcının güncel para birimi listesi 29 Temmuz 2026’da kontrol edildi ve Zcash artık ikisinde de bulunmuyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC’i listelemiyor; Zcash makalesi artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC’i listelemiyor. Listeden çıkarıldığı duyurulmadı; bu nedenle nedeni ve tarihi bilinmiyor.

İkisinden biri Zcash’i yeniden kabul etmeye başlarsa, yeni bir doğrulama tarihiyle tekrar ekleyin.

## Bu sayfadaki bilgileri güncel tutma

Gizlilik coin’lerine destek değişebilir; bu nedenle bu sayfanın doğruluğu son kontrolün ne zaman yapıldığına bağlıdır. İncelerken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Yukarıda çıkarılan iki işlemci için üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “”Zcash destekler”” ifadesi genellikle yalnızca şeffaf adresler anlamına gelir.
3. Doğrulama tarihini tablodan ve sağlayıcının bölümünden güncelleyin.
