<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Payment İşlemcileri

Bir satıcı olarak ZEC kabul etmenin 8 yolu, yan yana karşılaştırıldı. Her biri **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik coinlerine yönelik destek sık değişir; bu nedenle entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En fazla gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalıdır, açık kaynaklıdır ve fonlarınızı tutmaz.

Çevrim içi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki kaydındaki tarihli duyuruya bakın); bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödeme tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan gözetimsiz herhangi bir işlemciye görüntüleme anahtarınızı verirsiniz; böylece şirket, harcama yapamasa bile ödemelerinizi görebilir. Bundan kaçınmanın tek yolu yazılımı kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Bu sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka ucu her uç noktada HTTP 503 yanıtı verdi. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkin oldu; yine de ona güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[işlemciler:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Kartları nasıl okuyabilirsiniz

- **Saklama**, işlemcinin ZEC varlıklarınızı tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların kontrol ettiğiniz bir cüzdana gitmesi demektir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf, tutar ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucusunda barındırma**, arada bir şirket olmadan yazılımı kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamadığında, tahmin yürütmek yerine kayıtta “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” demekle aynı değildir.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay yalnızca görüntüleme yetkisi olan bir anahtar verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet fonlarınızı hiçbir zaman tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard desteklenir. Depoda Sapling geçmesine rağmen Sapling veya şeffaf adres desteği yoktur.

Ödeme başına %1 ücret alınır; yazılımı kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tamamı açık kaynaktır; SQLite kullanan bir Rust ikilisi veya Docker imajı olarak sunulur. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyonlar Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze QR kodunu kapsar.

Göz önünde bulundurmanız gereken iki nokta var. Hizmet Şubat 2026’da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Barındırılan planda işletmeci görüntüleme anahtarınızı tuttuğundan ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesindir; bu nedenle iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server, açık kaynaklı ve kendi sunucunuzda barındırabileceğiniz bir kripto para ödeme işlemcisidir.*

Fonların saklanması bakımından en güçlü seçenektir. Cüzdan arka ucu yalnızca görüntüleme yetkisine sahiptir ve seed ya da gizli anahtar tutmaz; bu nedenle sunucunun güvenliği ihlal edilse bile paranız harcanamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf adresler için alternatif sunmadığından buna güvenerek plan yapmayın.

Kurulum için feat/zec dalındaki btcpay-zcash Docker dalı ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarı gerekir. Varsayılan olarak uzaktaki bir lightwalletd düğümüne bağlanır; isterseniz Zebra ve lightwalletd yazılımlarını kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir sunucu örneğindeki her mağaza için tek bir Zcash cüzdan kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrim içi satıcılar için ücretsiz, kendi sunucunuzda barındırılan bir Zcash payment işlemci; Docker konteyneri olarak çalıştırılabilir veya Rust crate olarak uygulamanıza gömülebilir.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemcidir. Arnott bu işlemciyi kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir ancak harcama yapamaz; dolayısıyla sunucunun güvenliği ihlal edilse bile fonlarınızı aktaramaz. Anahtar kendi sunucunuzda kalır; böylece hiçbir şirket ödemelerinizi göremez.

Her ödeme adımı, Sapling ve Orchard alıcılarını içeren, şeffaf alıcısı olmayan yeni bir birleşik adres kullanır. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

Yalnızca kendi sunucunuzda barındırılır: tek bir Docker konteyneri ya da zaten çalıştırdığınız bir uygulamanın içindeki Rust crate’i. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüme ihtiyacınız yoktur.

Kurulumu eklentiyle değil, kodla yaparsınız. Siteniz ödeme adımında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de imzalı webhook’lar aracılığıyla para geldiğinde sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi olmadığından sitenizin koduna erişiminiz ya da bu erişime sahip bir geliştiriciniz olması gerekir.

Göz önünde bulundurmanız gereken noktalar var. Yazılım yeni: depo Haziran 2026’da açıldı, npm istemcisinin sürümü 0.1, henüz etiketlenmiş sürüm yok ve yayımlanmış bir güvenlik denetimi bulunmuyor. API’nin kendi oturum açma sistemi yoktur; bu nedenle onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, müşteriniz ile aranızda hiçbir üçüncü taraf olmadan doğrudan çalışan bir elektronik ödeme platformudur.*

Tarayıcıda çalışan bir yazar kasadır; böylece dizüstü bilgisayarınız, tabletiniz veya telefonunuz ödeme noktası olur. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirilmiş ve Zcash Community Grants tarafından finanse edilmiştir; bu finansman zcashd sürümünden Zebra sürümüne geçişi de kapsar.

Fonlar müşteriden doğrudan cüzdanınıza gider; arada kimse bulunmaz.

Korumalı ödemeleri destekler; Birleşik Adresler üzerinden Sapling ve Orchard alıcılarını kapsar ve ZIP 321’i izler. Güncel kaynakların hiçbiri şeffaf adresleri işlediğini belirtmiyor; bu nedenle bu sayfada artık bu iddia yer almıyor.

Kendi sunucunuzda gerçekten barındıramazsınız. ZGo sizin için Zcash altyapısını çalıştırır ve herhangi bir dağıtım kılavuzu yayımlamaz. Kaynak kodu geliştiricinin kendi Git sunucusunda herkese açıktır; ancak insanların genellikle bulduğu GitLab kopyası, 2022’den kalma güncelliğini yitirmiş bir yansıdır.

Hizmet ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturum gerektirir; ancak fiyatlandırma sayfasına şu anda erişilemiyor, bu nedenle burada bir ücret belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin Zcash dahil dijital varlıkları kendi saklamalı cüzdanlarından fiziksel mağazalarda harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme ağ geçidi değildir; dolayısıyla burada listelenen diğerlerinin yerine geçmez. Müşteri Zodl gibi Flexa destekli bir cüzdan açar, tek kullanımlık kodu gösterir ve mağaza kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri ödeme anına kadar kendi coinlerini elinde tutar. Satıcı olarak siz hiçbir zaman ZEC almazsınız. Flexa ödemeyi seçtiğiniz para biriminde size aktarır; kripto tarafını onlar yönetir.

Flexa tarafından yayımlanan duyuruda Zcash entegrasyonunun korumalı ZEC ile ödeme yapılmasını sağladığı belirtiliyor. Flexa’nin ödemeleri hangi adres türüne aldığı hiçbir yerde yayımlanmamış.

Ücret, dönüşüm ve saklama dahil olmak üzere ödeme başına %1’dir; bunlar için ek ücret alınmaz.

Hizmet Amerika Birleşik Devletleri’nde ve Temmuz 2026’dan bu yana 37 SEPA ülke ve bölgede kullanılabiliyor. Özellikle ZEC’nin Avrupa’da harcanıp harcanamayacağı belirtilmemiş.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, satıcıların Zcash payments kabul etmesini ve kolayca bağış almasını sağlayan bir kripto ödeme ağ geçididir.*

Korumalı adres desteği yoktur. Belgelerinde Zcash için şeffaf bir adres ayarlamanız söyleniyor ve bu şekilde özellikle belirtilen tek coin ZEC. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS’lerinde fonları saklamadıklarını ve özel anahtarları hiçbir zaman tutmadıklarını belirtiyorlar. İsteğe bağlı bir saklama bakiyesi vardır; emin olmanız gerekiyorsa hesap ayarlarınızı kontrol edin.

Doğrudan ödemelerde ücret %0,5; çoklu para birimi, sabit kur veya “ücreti kullanıcı öder” ödemelerinde ise %1’dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteğini listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıya alınmıştır; yukarıdaki tarihli duyuruya bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026 tarihinde kontrol edildi.** Plisio’nin [ana sayfası](https://plisio.net/), sistemin yeniden devreye alınması için çalışmalar sürerken gelen ve giden ödemelerin geçici olarak askıya alındığını belirtiyor. Fon göndermeden önce sağlayıcıya danışın. Hizmetin Zcash ile ilgili sayfası şu anda 404 hatası veriyor; bu, ZEC’nin listeden çıkarıldığını kanıtlamaz. Aşağıdaki ücret, saklama ve adres desteği ayrıntıları son olarak 29 Temmuz 2026’da incelendi ve yeniden doğrulanmadı.

Hizmeti gözetimli kabul edin. Plisio pazarlama materyallerinde gözetimsiz olduğunu söylüyor; ancak kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk saklama ve para çekme süreci açıklanıyor. Gözetimsiz olduğu iddiası doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API %0,5, White Label ise %1,5 ücretlidir. White Label, kendi sunucunuzda barındırma seçeneği değil, barındırılan hizmetin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulma nedeni bu ret kararıdır.

Tamamen gözetimlidir. Ödemeler Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabına ihtiyacınız vardır.

Cüzdanlar arası transferler ücretsizdir. Satıcı ödemelerinden %0,8 ücret alınır ve ücret 5 USD ile sınırlıdır; Mini Program satıcıları ise %1 öder.

Hizmete güvenmeden önce bulunduğunuz yerde kullanılabilir olup olmadığını kontrol edin. Binance Pay bazı ülke ve sektörlerde sunulmamaktadır; ZEC ise 2023’ten bu yana Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır. MiCA kapsamında AEA’daki hizmet de aksaklıklara uğramıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmiyorlar

Bu ikisi daha önce burada listelenmişti. Her sağlayıcının güncel para birimi listesi 29 Temmuz 2026’da kontrol edildi ve Zcash ikisinde de artık bulunmuyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya güncel para birimleri API’sinde ZEC listelemiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC listelemiyor. Listeden çıkarıldığı duyurulmadığından nedeni ve tarihi bilinmiyor.

İkisi de Zcash’yi yeniden kabul etmeye başlarsa, güncel doğrulama tarihiyle tekrar ekleyin.

## Bu sayfayı güncel tutma

Gizlilik coinlerine verilen destek zamanla değişir; dolayısıyla bu sayfanın doğruluğu son kontrolün ne zaman yapıldığına bağlıdır. Gözden geçirirken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Yukarıda çıkarılan iki işlemci için üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekler” ifadesi genellikle yalnızca şeffaf adresleri kapsar.
3. Tablodaki ve sağlayıcının kendi bölümündeki doğrulama tarihini güncelleyin.
