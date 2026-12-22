<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Payment İşlemcileri

Bir satıcı olarak ZEC kabul etmenin yolları, yan yana karşılaştırmalı. Zcash Payment Service için **1 Kasım 2026**, PetraPay için **9 Aralık 2026** tarihinde eklenmeleri dışında her kayıt, **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API'si üzerinden kontrol edildi.

Gizlilik varlıklarına yönelik destek sık değişiyor; bu nedenle her satırda kendi doğrulama tarihi yer alıyor. Bunu aylar sonra okuyorsanız entegrasyon yapmadan önce sağlayıcının sitesini kontrol edin.

<div class="processor-table">

| İşlemci | Saklama | Korumalı ZEC | Kendi sunucunuzda barındırma | Satıcı ücreti | Bölgeler / KYC | Doğrulama |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Gözetimsiz | Evet, Birleşik Adresler üzerinden Orchard | Evet, açık kaynaklı | Ödeme başına %1, kendi sunucunuzda barındırırsanız ücretsiz | KYC yok, bölgeler belirtilmemiş | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Gözetimsiz, yalnızca görüntüleme anahtarıyla | Evet, yalnızca korumalı (Sapling, Orchard, UA) | Evet, açık kaynaklı | Yok, yalnızca ağ ücretlerini ödersiniz | Küresel, KYC yok | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Gözetimsiz, yalnızca gelen görüntüleme anahtarıyla | Evet, yalnızca korumalı (Sapling ve Orchard) | Evet, yalnızca kendi sunucunuzda barındırılabilir, açık kaynaklı | Yok, yalnızca ağ ücretlerini ödersiniz | Hesap yok, KYC yok | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Gözetimsiz | Evet, yalnızca Orchard, her ödeme için yeni adres | Evet, açık kaynaklı (MIT) | Satıcı ücreti yok, müşterinin fiyat teklifi takas ücretlerini içerir | Hesap yok, KYC yok | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Gözetimsiz | Evet, Sapling ve Orchard | Hayır, barındırılan hizmet | Ön ödemeli oturum, fiyat yayımlanmamış | KYC belirtilmemiş, bölgeler belirtilmemiş | 2026-07-29 |
| [Flexa](https://flexa.co/) | Müşteri kendi varlıklarını saklar, satıcı itibari para birimiyle ödeme alır | Müşteri korumalı olarak harcar, alıcı taraf belgelenmemiş | Hayır | Ödeme başına %1 | ABD ve 37 SEPA ülke, AB'de ZEC olduğu doğrulanmamış | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Varsayılan olarak gözetimsiz | Hayır, yalnızca şeffaf adres | Hayır | %0,5 veya dönüştürme ile %1 | Yasak olduğu yerler dışında küresel, başlamak için KYC gerekmez | 2026-07-29 |
| Plisio — ödemeler durduruldu, siteye ulaşılamıyor | Pazarlama iddialarına rağmen gözetimli | Belgelenmemiş | Hayır | API için %0,5, beyaz etiket için %1,5 | Ödeme almak için KYC gerekmez | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Gözetimli, zincir dışında | Hayır, korumalı yatırımlar reddediliyor | Hayır | Cüzdandan cüzdana ücretsiz, para çekme işlemlerinde %0,8 | Coğrafi kısıtlamalı, ZEC Fransa, İspanya, İtalya ve Polonya'da listeden çıkarıldı | 2026-07-29 |

</div>

### Sütunların anlamı

**Saklama**, işlemcinin ZEC varlıklarınızı elinde tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların sizin kontrol ettiğiniz bir cüzdana gittiği anlamına gelir.

**Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, miktarın ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.

**Kendi sunucunuzda barındırma**, arada bir şirket olmadan yazılımı kendiniz çalıştırıp çalıştıramayacağınızı belirtir.

**Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini içermez.

Bir sağlayıcı bir bilgiyi yayımlamadığında tahmin yürütmek yerine kayıtta “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” anlamına gelmez.

### Hangisini seçmeli

En fazla gizlilik ve kontrol için kendi sunucunuzda barındırılan **BTCPay Server**, **CipherPay** veya sitenize biraz kod ekleyebiliyorsanız **Zcash Payment Service** kullanın. Üçü de korumalı ve açık kaynaklıdır; varlıklarınızı sizin adınıza tutmaz.

Çevrimiçi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu barındırılan bir ödeme geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri durdurdu ve sitesi artık çözümlenmiyor (aşağıdaki kaydındaki tarihli bildirime bakın); bu nedenle onu seçmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödeme miktarını ve adresini blokzincirde yayımlar. Ayrıca barındırılan gözetimsiz işlemcilerde görüntüleme anahtarınızı verirsiniz; bu nedenle şirket, harcama yapamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu, hizmeti kendi sunucunuzda barındırmaktır.

<div class="processor-note">

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Bu sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka ucu her uç noktada HTTP 503 hatası döndürdü. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkin oldu; yine de güvenmeden önce hizmetin çalıştığını doğrulayın.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" class="processor-logo" />
- **Destek Türü**: Korumalı (Orchard, Birleşik Adresler üzerinden)
- **Açıklama**: Dakikalar içinde Zcash kabul edin; gözetimsiz, alıcı verisi yok, aracı yok.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" width="200" hidden />

CipherPay görüntüleme amaçlı bir anahtar verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet varlıklarınızı elinde tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard desteklenir. Depo README'sinde Sapling geçmesine rağmen Sapling veya şeffaf adres desteği yoktur.

Ödeme başına %1 ücret alınır; kendiniz çalıştırırsanız tamamen ücretsizdir. Tümü, SQLite ile Rust ikili dosyası veya Docker imajı olarak kullanılabilen açık kaynaklı bir yazılımdır. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyon seçenekleri arasında Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze kullanım için QR bulunur.

Dikkate almanız gereken iki nokta var. Şubat 2026'da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda işletmeci görüntüleme anahtarınızı elinde tutar ve ödemelerinizi görebilir. Hizmeti kendi sunucunuzda barındırmak bunu önler. Ayrıca korumalı ödemeler kesin olduğundan para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" class="processor-logo" />
- **Destek Türü**: Yalnızca korumalı (Sapling, Orchard, Birleşik Adres)
- **Açıklama**: BTCPay Server açık kaynaklı, kendi sunucunuzda barındırılan bir kripto para ödeme işlemcisidir.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" width="200" hidden />

Varlıkların saklanması açısından en güçlü seçenektir. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır ve tohum ya da gizli anahtar tutmaz; dolayısıyla sunucu ele geçirilse bile paranız harcanamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf adres desteği yoktur; bu nedenle şeffaf adres seçeneği olduğunu varsaymayın.

Yüklemek için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar; dilerseniz Zebra ve lightwalletd bileşenlerini kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir örnekteki tüm mağazalar için tek bir Zcash cüzdanı kullanır. Bu nedenle eklentiyi paylaşılan bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdan desteği üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

**Son doğrulama:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Destek Türü**: Yalnızca korumalı (Sapling ve Orchard)
- **Açıklama**: Çevrimiçi satıcılar için ücretsiz, kendi sunucunuzda barındırabileceğiniz bir Zcash payment işlemcisi. Docker kapsayıcısı olarak çalıştırılabilir veya Rust crate'i olarak uygulamaya eklenebilir.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemcidir. Arnott, işlemciyi kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ama harcama yapamaz; bu nedenle sunucu ele geçirilse bile varlıklarınız taşınamaz. Anahtar kendi sunucunuzda kalır; böylece hiçbir şirket ödemelerinizi göremez.

Her ödeme adımında Sapling ve Orchard alıcıları olan, şeffaf alıcısı bulunmayan yeni bir birleşik adres oluşturulur. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret yok, hesap yok, kullanım ölçümü yok. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

Yalnızca kendi sunucunuzda barındırılabilir: Tek bir Docker kapsayıcısı olarak veya mevcut uygulamanızda kullanacağınız bir Rust crate'i olarak çalıştırabilirsiniz. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; tam düğüme ihtiyacınız olmaz.

Kurulumu eklentiyle değil, kod yazarak yaparsınız. Ödeme sırasında siteniz hizmetten bir ödeme adresi ve QR kodu ister; hizmet de para geldiğinde imzalı web kancalarıyla sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo store](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi olmadığından sitenizin kodunu kontrol edebilmeniz ya da bunu yapabilecek bir geliştiriciye sahip olmanız gerekir.

Dikkate almanız gerekenler: Yeni bir yazılımdır. Depo Haziran 2026'da açıldı, npm istemcisi 0.1 sürümünde ve henüz etiketlenmiş sürümü yok; yayımlanmış bir güvenlik denetimi de bulunmuyor. API'sinin kendi oturum açma sistemi olmadığından onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Destek Türü**: Yalnızca korumalı (Orchard)
- **Açıklama**: Müşterilerin 190'dan fazla token ile ödeme yaptığı ve satıcının korumalı ZEC aldığı, gözetimsiz bir ödeme geçidi.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Müşteriler USDC, ETH, SOL, BTC veya başka bir token ile ödeme yapar; ardından NEAR Intents takası, korumalı ZEC tutarını doğrudan sizin cüzdanınıza gönderir. Müşteriler ayrıca ZIP-321 QR koduyla doğrudan korumalı ZEC gönderebilir. PetraPay, fonları veya anahtarları asla elinde tutmadığını söylüyor; belgeleri ve açık kaynaklı (MIT) kodu da bunu doğruluyor.

Cüzdanınızdan bir birleşik adres havuzu verirsiniz; her fatura veya ödeme adımında bunlardan yeni biri kullanılır. Görüntüleme anahtarı istemez. Yalnızca Orchard alıcısı olan adresleri kabul eder; yalnızca Sapling alıcısı olanları ve şeffaf adresleri reddeder.

Faturalar, tekrar kullanılabilir ödeme bağlantıları, barındırılan ödeme sayfası, “PetraPay ile öde” npm düğmesi, imzalı web kancaları olan REST API veya fiş yazdırma özellikli Android satış noktası uygulamasıyla ödeme alabilirsiniz. Hesaplar, tarayıcıda tutulan 12 kelimelik bir ifadeden türetilen anahtarlardır; e-posta, parola veya KYC gerekmez. Kendi örneğinizi de çalıştırabilirsiniz.

Satıcı, ödeme adımında belirtilen tutarın tamamını alır. Takas ve ağ ücretleri müşteriye gösterilen fiyat teklifine dahildir; barındırılan örnek bu teklifte gösterilen bir platform ücreti de ekleyebilir.

Dikkate almanız gerekenler: Yeni bir yazılımdır. Depo Eylül 2026'da açıldı ve npm paketi 0.1.0 sürümünde. Takas işleminin bir kısmı, ödeyenin kendi Zincirinde ve NEAR Intents gezgininde herkese açıktır; ancak tek kullanımlık korumalı alıcı adresi ödemelerinizin birbirine bağlanmasını önler. README'de Orchard mutabakatının canlı fiyat teklifleriyle kontrol edildiği ancak henüz finanse edilmiş uçtan uca bir ödemeyle denenmediği yazıyor. Yayımlanmış bir güvenlik denetimi yok. Her korumalı ödemede olduğu gibi para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" class="processor-logo" />
- **Destek Türü**: Korumalı (Sapling ve Orchard)
- **Açıklama**: ZGo, üçüncü tarafları aradan çıkararak müşterinizden doğrudan size ödeme yapılmasını sağlayan bir elektronik ödeme platformudur.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" width="200" hidden />

Tarayıcıda çalıştırdığınız bir kasadır; dizüstü bilgisayar, tablet veya telefonunuzu ödeme noktasına dönüştürür. Ayrıca bir WooCommerce eklentisi ve REST API'si vardır. Vergara Technologies tarafından geliştirildi ve Zcash Community Grants tarafından finanse edildi; buna zcashd'dan Zebra'a geçiş de dahildir.

Fonlar, araya kimse girmeden müşteriden doğrudan cüzdanınıza gider.

Birleşik Adresler üzerinden Sapling ve Orchard özelliklerini kapsayan korumalı ödemeleri destekler ve ZIP 321'i izler. Şeffaf adresleri işlediğini belirten güncel bir kaynak olmadığından bu sayfa artık bu yönde bir iddiada bulunmuyor.

Hizmeti gerçekten kendi sunucunuzda barındıramazsınız. ZGo, Zcash altyapısını sizin için çalıştırır ve kurulum kılavuzu yayımlamaz. Kaynak kodu geliştiricinin kendi Git sunucusunda herkese açıktır; ancak insanların genellikle bulduğu GitLab kopyası, 2022'den kalma güncelliğini yitirmiş bir aynadır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda ulaşılamadığından burada herhangi bir fiyat belirtilmiyor.

**Son doğrulama:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa logo" class="processor-logo" />
- **Destek Türü**: Müşteri korumalı olarak harcar, alıcı taraf belgelenmemiş
- **Açıklama**: Flexa, müşterilerin kendi gözetimlerindeki bir cüzdandan Zcash dahil dijital varlıkları perakende satış noktalarında harcamasını sağlayan bir ödeme ağıdır.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa logo" width="200" hidden />

Flexa bir ödeme geçidi değildir; bu nedenle burada listelenen diğer seçeneklerin yerine geçmez. Müşteri, Zodl gibi Flexa destekli bir cüzdan açar, tek kullanımlık bir kod gösterir ve dükkân bu kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri, ödeme anına kadar kendi coinlerini elinde tutar. Satıcı olarak siz ZEC almazsınız. Flexa size seçtiğiniz para biriminde ödeme yapar; böylece kripto tarafını onlar yönetir.

Flexa tarafından yayımlanan duyuruda Zcash entegrasyonunun korumalı ZEC ile ödeme yapmayı sağladığı belirtiliyor. Flexa'ın hangi adres türüne ödeme aldığı hiçbir yerde yayımlanmamış.

Ücret, dönüşüm ve saklama ek ücret olmadan dahil olmak üzere, ödeme başına %1'dir.

ABD'de ve Temmuz 2026'dan bu yana 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC'ın Avrupa'da harcanıp harcanamayacağı belirtilmemiş.

**Son doğrulama:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" class="processor-logo processor-logo-wide" />
- **Destek Türü**: Yalnızca şeffaf
- **Açıklama**: NOWPayments, satıcıların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme geçididir.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" width="200" hidden />

Korumalı adres desteği yoktur. Belgelerinde Zcash için şeffaf bir adres ayarlamanız söyleniyor; bu şekilde özellikle belirtilen tek coin ZEC'dır. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS bölümünde fonları saklamadıkları ve özel anahtarları hiçbir zaman ellerinde tutmadıkları yazıyor. İsteğe bağlı bir saklama bakiyesi olduğundan emin olmak için hesap ayarlarınızı kontrol edin.

Doğrudan ödemede ücret %0,5; çoklu para birimli, sabit kurla veya “ücreti kullanıcı öder” seçeneğiyle yapılan ödemelerde %1'dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında küresel olarak kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio logo" class="processor-logo processor-logo-wide" />

> **Siteye ulaşılamıyor — 16 Aralık 2026 tarihinde kontrol edildi.** plisio.net adresi artık DNS üzerinden çözümlenmiyor; bu nedenle siteye giden bağlantılar bu sayfadan kaldırıldı. Site en son 12 Kasım 2026'da kontrol edildiğinde ana sayfada, kurtarma çalışmaları sürerken gelen ve giden ödemelerin geçici olarak durdurulduğu belirtiliyordu. Sağlayıcıya yeniden ulaşılabilir hâle gelip ödemelerin yeniden başladığını doğrulamadıkça Plisio adresine fon göndermeyin. Aşağıdaki ücret, saklama ve adres desteği bilgileri en son 29 Temmuz 2026'da incelendi ve yeniden doğrulanmadı.

- **Destek Türü**: Şeffaf (belgelenmemiş)
- **Açıklama**: Plisio, Zcash desteği sunduğunu belirtmiş bir kripto para ödeme geçididir. Ödeme işleme durduruldu ve siteye şu anda ulaşılamıyor; yukarıdaki tarihli bildirime bakın.
- **URL**: plisio.net (şu anda erişilemiyor)
<img src="/content-images/plisio-wordmark.png" alt="Plisio logo" width="200" hidden />

Gözetimli olarak değerlendirin. Plisio pazarlama materyallerinde gözetimsiz olduğunu söylüyor; ancak kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk saklama ve para çekme süreci anlatılıyor. Gözetimsiz olduğu doğrulanamadı.

Plisio, hangi Zcash adres türlerini kullandığını hiç belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ödeme geçidi ve API %0,5, Beyaz Etiket ise %1,5 ücret alır. Beyaz Etiket kendi sunucunuzda barındırma değil, barındırılan hizmetin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" class="processor-logo" />
- **Destek Türü**: Yalnızca şeffaf, korumalı yatırımlar reddediliyor
- **Açıklama**: Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" width="200" hidden />

Binance, korumalı adreslerden gönderilen ZEC varlıklarını reddeder. TEX adreslerinin oluşturulma nedeni bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler, Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabınızın olması gerekir.

Cüzdandan cüzdana aktarımlar ücretsizdir. Satıcı ödemelerinin ücreti en fazla 5 USD olmak üzere %0,8; Mini Program satıcılarınınki ise %1'dir.

Güvenmeden önce bulunduğunuz yerde kullanılabildiğini kontrol edin. Binance Pay bazı ülke ve sektörlerde sunulmuyor, ZEC ise 2023'ten beri Fransa, İspanya, İtalya ve Polonya'daki kullanıcılar için listeden çıkarıldı. EEA'daki hizmet de MiCA kapsamında kesintiye uğradı.

**Son doğrulama:** 2026-07-29

---

### Artık ZEC kabul etmeyenler

Bu iki işlemci daha önce burada listeleniyordu. Her ikisinin de güncel para birimi listesi 29 Temmuz 2026'da kontrol edildi ve ikisinde de Zcash artık bulunmuyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API'sinde ZEC göstermiyor; Zcash makalesi artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API'sinde ZEC göstermiyor. Listeden çıkarıldığı duyurulmadığından nedeni ve tarihi bilinmiyor.

İkisinden biri Zcash desteğini geri getirirse, yeni doğrulama tarihiyle yeniden ekleyin.

### Bu sayfanın güncel tutulması

Gizlilik coinlerine yönelik destek sürekli değişiyor; bu sayfanın doğruluğu en son ne zaman kontrol edildiğine bağlı. Sayfayı gözden geçirirken:

1. Sağlayıcının kendi para birimi listesini veya API'sini kontrol edin. Yukarıda kaldırılan iki işlemciyle ilgili üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekler” ifadesi genellikle yalnızca şeffaf adresleri anlatır.
3. Tablodaki ve sağlayıcının kendi bölümündeki doğrulama tarihini güncelleyin.
