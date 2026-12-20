<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ödeme İşlemcileri

Bir satıcı olarak ZEC kabul etmenin yan yana karşılaştırılmış 8 yolu. Her biri **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik coin’lerine yönelik destek sık değiştiğinden, entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli?

En fazla gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Bu üç seçenek de korumalıdır, açık kaynaklıdır ve paranızı sizin adınıza tutmaz.

Çevrimiçi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu, barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki kaydındaki tarihli duyuruya bakın); bu yüzden şimdilik onu seçmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödemenin tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan ve gözetimsiz herhangi bir işlemciye görüntüleme anahtarınızı verirsiniz; bu nedenle şirket paranızı harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** api.zgo.cash adresindeki ZGo arka ucu, bu sayfa kontrol edilirken tüm uç noktalarda HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve bakım sorumlusu bu ay toplulukta aktifti; yine de hizmete güvenmeden önce çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Kartları nasıl okumalı?

- **Saklama**, işlemcinin ZEC varlıklarınızı tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların kontrol ettiğiniz bir cüzdana gittiği anlamına gelir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutar ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, arada bir şirket olmadan yazılımı kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamadığında, tahminde bulunmak yerine kayıtta “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” demekle aynı değildir.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay için salt görüntüleme anahtarı verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet paranızı asla tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard. Sapling veya şeffaf desteği yoktur; deponun README dosyasında Sapling geçmesine rağmen.

Ödeme başına %1 ücret alır; kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tamamı, SQLite ile Rust ikilisi ya da Docker imajı olarak sunulan açık kaynaklı yazılımdır. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyon seçenekleri arasında Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze kullanım için QR bulunur.

Dikkate almanız gereken iki nokta var. Şubat 2026’da kullanıma sunuldu ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda işletmeci görüntüleme anahtarınızı elinde tutar ve ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesinleşmiştir; bu yüzden para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server açık kaynaklı, kendi sunucunuzda barındırabileceğiniz bir kripto para ödeme işlemcisidir.*

Varlıkların saklanması açısından en güçlü seçenek. Cüzdan arka ucu salt görüntüleme amaçlıdır ve herhangi bir kurtarma ifadesi ya da gizli anahtar tutmaz; bu nedenle sunucu ele geçirilse bile paranız harcanamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresler buna dahildir. Şeffaf adreslere geçiş seçeneği yoktur; böyle bir seçeneğe güvenerek plan yapmayın.

Kurmak için feat/zec dalındaki btcpay-zcash Docker çatalına ve Zkool ya da Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar; isterseniz Zebra ve lightwalletd bileşenlerini kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir örnekteki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi satıcılar için ücretsiz, kendi sunucunuzda barındırabileceğiniz Zcash payment işlemcisi. Docker konteyneri olarak çalıştırabilir veya Rust crate olarak uygulamanıza ekleyebilirsiniz.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemci. Arnott bu işlemciyi kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca bir gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ancak onları harcayamaz; bu yüzden sunucu ele geçirilse bile paranız aktarılamaz. Anahtar kendi sunucunuzda kalır, dolayısıyla hiçbir şirket ödemelerinizi görmez.

Her ödeme sayfası, Sapling ve Orchard alıcılarını içeren ve şeffaf alıcısı olmayan yeni bir Birleşik Adres kullanır. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

Yalnızca kendi sunucunuzda barındırabilirsiniz: Bir Docker konteyneri çalıştırabilir veya zaten kullandığınız bir uygulamanın içine Rust crate’ini ekleyebilirsiniz. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüme ihtiyacınız yoktur.

Kurulum için eklenti değil, kod gerekir. Siteniz ödeme sayfasında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de imzalı webhook’lar aracılığıyla para geldiğinde sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; bu yüzden sitenizin kodunu yönetebilmeniz ya da bunu yapabilecek bir geliştiriciye sahip olmanız gerekir.

Dikkate almanız gerekenler: Yazılım yeni. Depo Haziran 2026’da açıldı, npm istemcisi 0.1 sürümünde, henüz etiketlenmiş bir sürüm yok ve yayımlanmış güvenlik denetimi bulunmuyor. API’nin kendi oturum açma mekanizması olmadığından, onu özel bir ağda tutun ve asla internete açmayın. Ayrıca her korumalı ödemede olduğu gibi, para iadesi için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, müşterinizden size doğrudan, üçüncü taraflar olmadan ödeme yapılmasını sağlayan elektronik bir ödeme platformudur.*

Tarayıcıda çalıştırdığınız bir kasa uygulamasıdır; dizüstü bilgisayarınızı, tabletinizi veya telefonunuzu ödeme noktasına dönüştürür. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirildi ve Zcash Community Grants tarafından finanse edildi; finansman zcashd’dan Zebra’a geçişi de kapsadı.

Para, müşteriden doğrudan cüzdanınıza gider; arada kimse yoktur.

Korumalı ödemeleri destekler; Sapling ve Orchard, Birleşik Adresler üzerinden kullanılabilir ve ZIP 321 standardını izler. Güncel kaynakların hiçbiri şeffaf adresleri desteklediğini söylemiyor; bu nedenle bu sayfa artık desteklediğini iddia etmiyor.

Gerçek anlamda kendi sunucunuzda barındıramazsınız. ZGo, Zcash altyapısını sizin için çalıştırır ve herhangi bir dağıtım kılavuzu yayımlamaz. Kaynak kodu bakım sorumlusunun kendi Git sunucusunda herkese açıktır, ancak çoğu kişinin bulduğu GitLab kopyası 2022’den kalma güncelliğini yitirmiş bir yansıdır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda ulaşılamadığından burada fiyat belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin kendi saklama cüzdanlarından Zcash dâhil dijital varlıkları mağazalarda harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme sayfası ağ geçidi değildir ve burada listelenen diğer seçeneklerin yerine kullanılamaz. Müşteri, Zodl gibi Flexa destekli bir cüzdanı açar, tek kullanımlık kodu gösterir ve mağaza kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri, ödeme anına kadar kendi coin’lerini elinde tutar. Satıcı olarak siz hiçbir zaman ZEC almazsınız. Flexa seçtiğiniz para biriminde sizinle mutabakat sağlar; kripto işlemleri onların sorumluluğundadır.

Flexa tarafından yayımlanan duyuruda, Zcash entegrasyonuyla korumalı ZEC kullanılarak ödeme yapılabildiği belirtiliyor. Flexa’nin hangi adres türüne ödeme aldığı hiçbir yerde yayımlanmamış.

Dönüştürme ve varlıkların saklanması ek ücret olmadan dâhil olmak üzere, ödeme başına ücret %1’dir.

Amerika Birleşik Devletleri’nde, ayrıca Temmuz 2026’dan beri 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC’nin Avrupa’da harcanıp harcanamayacağı belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, satıcıların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme ağ geçididir.*

Korumalı adres desteği yoktur. Belgeleri, Zcash için şeffaf bir adres belirlemenizi söylüyor ve ZEC bu şekilde özellikle belirtilen tek coin’dir. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS’lerinde varlıkları saklamadıklarını ve özel anahtarları asla ellerinde tutmadıklarını söylüyorlar. İsteğe bağlı bir saklama bakiyesi vardır; bu yüzden emin olmak istiyorsanız hesap ayarlarınızı kontrol edin.

Tek bir ödeme için ücret %0,5; çoklu para birimi, sabit kur veya “ücreti kullanıcı öder” ödemelerinde %1’dir. Ağ ücretleri ayrıca eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteği sunduğunu belirten bir kripto para ödeme ağ geçididir. Ödeme işlemleri şu anda askıya alınmıştır; yukarıdaki tarihli duyuruya bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026 tarihinde kontrol edildi.** Plisio’nin [ana sayfasında](https://plisio.net/), hizmeti yeniden çalışır hâle getirme çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığı yazıyor. Para göndermeden önce sağlayıcıyla görüşün. Zcash’e özel sayfası şu anda 404 hatası veriyor; bu durum ZEC’in listeden çıkarıldığını kanıtlamaz. Aşağıdaki ücret, varlıkların saklanması ve adres desteği ayrıntıları en son 29 Temmuz 2026’da gözden geçirildi ve yeniden doğrulanmadı.

Gözetimli olduğunu varsayın. Plisio’nin pazarlama materyalleri gözetimsiz olduğunu söylüyor; ancak kendi yardım sayfalarında platformda tutulan bakiyelerden, soğuk depolamadan ve para çekme sürecinden söz ediliyor. Gözetimsiz olduğu iddiası doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API için %0,5, White Label için %1,5 ücret alınır. White Label, kendi sunucunuzda barındırma değil, barındırılan hizmetin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments desteği sunan bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulma nedeni bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler Binance Pay cüzdanları arasında zincir dışı aktarılır ve doğrulanmış bir Binance hesabına ihtiyacınız vardır.

Cüzdandan cüzdana aktarımlar ücretsizdir. Satıcı ödemelerinin ücreti en fazla 5 USD olmak üzere %0,8’dir; Mini Program satıcıları ise %1 öder.

Hizmete güvenmeden önce bulunduğunuz yerde kullanılabilirliğini kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmaz; ZEC 2023’ten beri Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır ve EEA’daki hizmet, MiCA kapsamında kesintiye uğramıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu iki sağlayıcı daha önce burada listelenmişti. Her iki sağlayıcının da canlı para birimi listesi 29 Temmuz 2026’da kontrol edildi; Zcash artık ikisinde de yok.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC göstermiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC göstermiyor. Listeden çıkarıldığı duyurulmadığından nedeni ve tarihi bilinmiyor.

Bu sağlayıcılardan biri Zcash’i yeniden kabul etmeye başlarsa, güncel bir doğrulama tarihiyle tekrar ekleyin.

## Bu sayfanın doğruluğunu koruma

Gizlilik coin’lerine yönelik destek değişebildiğinden, bu sayfanın doğruluğu en son kontrol edildiği tarihe bağlıdır. Sayfayı gözden geçirirken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Üçüncü taraf listeleri, yukarıda çıkarılan iki işlemci için de güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekliyor” ifadesi genellikle yalnızca şeffaf adreslerin desteklendiği anlamına gelir.
3. Doğrulama tarihini tabloda ve ilgili sağlayıcının bölümünde güncelleyin.
