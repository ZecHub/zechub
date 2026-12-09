<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment İşlemcileri

Tüccar olarak ZEC kabul etmenin yan yana karşılaştırılmış 8 yolu. Her biri, **29 Temmuz 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik odaklı coin’lere verilen destek sık sık değişiyor; bu nedenle entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En fazla gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalı, açık kaynaklıdır ve fonlarınızı ellerinde tutmaz.

Çevrimiçi değil de bir mağazada ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu, barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki bölümündeki tarihli bildirime bakın); bu nedenle şimdilik onu tercih etmeyin.

Tekrar vurgulamakta fayda var: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödemenin tutarını ve adresini blokzincirde yayımlar. Ayrıca, gözetimsiz ve barındırılan herhangi bir işlemciye görüntüleme anahtarınızı (viewing key) verdiğinizde şirket, fonlarınızı harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu hizmeti kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 Temmuz 2026.** Sayfa kontrol edilirken api.zgo.cash adresindeki ZGo arka ucu tüm uç noktalarda HTTP 503 hatası verdi. Proje terk edilmiş değil ve projeyi sürdüren kişi bu ay toplulukta etkin oldu; ancak projeye güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Kartları nasıl okuyabilirsiniz

- **Fonların gözetimi**, işlemcinin ZEC varlıklarınızı elinde tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların kontrol ettiğiniz bir cüzdana aktarılması anlamına gelir.
- **Korumalı ZEC**, korumalı havuz üzerinden ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarların ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, yazılımı arada bir şirket olmadan kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Tüccar ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamamışsa tahminde bulunmak yerine ilgili bölümde “belirtilmemiş” veya “belgelenmemiş” yazar. Bu, “yok” anlamına gelmez.

## [CipherPay](https://www.cipherpay.app)

*Zcash dakikalar içinde kabul edin; gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay'a yalnızca görüntüleme yetkisi olan bir anahtar verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet hiçbir zaman fon tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard desteklenir. Depozitolu Sapling veya şeffaf destek yoktur; depodaki README dosyasında Sapling'ten söz edilmesine rağmen durum böyledir.

Her ödeme için %1 ücret alınır; hizmeti kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tümüyle açık kaynaklıdır; SQLite ile Rust ikilisi olarak veya Docker imajı olarak kullanılabilir. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyon seçenekleri arasında Shopify, WooCommerce, REST API, barındırılan ödeme sayfası, ödeme bağlantıları ve yüz yüze ödemeler için QR kodu bulunur.

Dikkate almanız gereken iki nokta var. Hizmet Şubat 2026'da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Ayrıca, barındırılan planda hizmeti işleten taraf görüntüleme anahtarınızı elinde tutar ve ödemelerinizi görebilir. Kendi sunucunuzda barındırmanız bunu önler. Korumalı ödemeler geri alınamadığından, iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server açık kaynaklı, kendi sunucunuzda barındırabileceğiniz bir kripto para ödeme işlemcisidir.*

Fonların gözetimi açısından en güçlü seçenek budur. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır ve seed ya da gizli anahtar tutmaz; dolayısıyla sunucu ele geçirilse bile paranız harcanamaz.

Yalnızca korumalı adresleri destekler: Sapling, Orchard ve Birleşik Adresler. Şeffaf bir alternatif yoktur; bu nedenle böyle bir seçeneğe bel bağlamayın.

Kurulum için feat/zec dalındaki btcpay-zcash Docker fork'una ve Zkool ya da Zingo gibi bir cüzdandan dışa aktarılmış görüntüleme anahtarına ihtiyacınız var. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar; dilerseniz Zebra ve lightwalletd'ı kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir kısıtlama var: Eklenti, bir örnekteki tüm mağazalar için tek bir Zcash cüzdanı kullanır; bu nedenle paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi için ücret alınmaz. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi tüccarlar için ücretsiz, kendi sunucunuzda barındırabileceğiniz bir Zcash payment işlemcisi; Docker kapsayıcısı olarak çalıştırılabilir veya Rust crate'i olarak uygulamaya gömülebilir.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemcidir. Arnott, kendi uygulamasında gerçek ödemeler için bu işlemciyi zaten kullanıyor.

Yalnızca gelen görüntüleme anahtarını (UIVK) tutar. Ödemelerin geldiğini görebilir, ancak harcayamaz; dolayısıyla sunucu ele geçirilse bile fonlarınızı başka yere aktaramaz. Anahtar kendi sunucunuzda kalır; böylece hiçbir şirket ödemelerinizi görmez.

Her ödeme adımı için Sapling ve Orchard alıcılarını içeren, şeffaf alıcısı olmayan yeni bir Birleşik Adres oluşturulur. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap veya kullanım ölçümü yoktur. Zcash ağ ücretlerini ve barındırma masraflarınızı ödersiniz.

Yalnızca kendi sunucunuzda barındırılabilir: Tek bir Docker kapsayıcısı olarak ya da zaten çalıştırdığınız bir uygulamanın içinde Rust crate'i olarak. Zincir verilerini seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüm çalıştırmanız gerekmez.

Kurulumu için eklenti değil, kod gerekir. Siteniz ödeme adımında hizmetten bir ödeme adresi ve QR kodu ister; para geldiğinde hizmet, imzalı webhook'lar aracılığıyla sitenize bildirim gönderir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; dolayısıyla sitenizin kodunu kontrol edebilmeniz ya da bunu yapabilecek bir geliştiriciyle çalışmanız gerekir.

Dikkate alınması gerekenler: Hizmet yeni; depo Haziran 2026'da açıldı, npm istemcisi 0.1 sürümünde, henüz etiketlenmiş bir sürüm yok ve yayımlanmış bir güvenlik denetimi bulunmuyor. Kendi API'sinde oturum açma özelliği yoktur; bu nedenle hizmeti özel bir ağda tutun ve asla internete açmayın. Ayrıca, her korumalı ödemede olduğu gibi, iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, üçüncü tarafları aradan çıkararak müşterinizden doğrudan size ödeme yapılmasını sağlayan bir elektronik ödeme platformudur.*

Tarayıcıda çalışan bir kasa uygulamasıdır; böylece bir dizüstü bilgisayar, tablet veya telefon ödeme noktası olarak kullanılabilir. Ayrıca bir WooCommerce eklentisi ve REST API'si vardır. Vergara Technologies tarafından geliştirilen platform, Zcash Community Grants tarafından finanse edilmiştir; zcashd'den Zebra'e geçiş de bu kapsamda desteklenmiştir.

Fonlar, arada kimse olmadan müşteriden doğrudan cüzdanınıza gider.

Korumalı ödemeleri destekler; Birleşik Adresler üzerinden Sapling ve Orchard alıcılarını kapsar ve ZIP 321 ile uyumludur. Güncel kaynaklarda şeffaf adresleri işlediğine dair bilgi yoktur; bu nedenle artık bu sayfada böyle bir iddiada bulunmuyoruz.

Bunu gerçekten kendi sunucunuzda barındıramazsınız. ZGo sizin için Zcash altyapısını işletiyor ve herhangi bir dağıtım kılavuzu yayımlamıyor. Kaynak kodu bakımcının kendi Git sunucusunda herkese açık, ancak insanların genellikle bulduğu GitLab kopyası 2022'den kalma eski bir aynadır.

Hizmet ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda erişilemiyor, bu nedenle burada bir fiyat belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin gözetimsiz bir cüzdandan Zcash dâhil dijital varlıkları perakende satış noktalarında harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme sayfası ağ geçidi değildir; bu nedenle buradaki diğer seçeneklerin yerine geçmez. Müşteri, Flexa destekli Zodl gibi bir cüzdan açar, tek kullanımlık bir kod gösterir ve mağaza bu kodu tarar. ZEC faturası ya da e-ticaret eklentisi yoktur.

Müşteriler ödeme anına kadar kendi coin'lerini ellerinde tutar. Tüccar olarak siz ZEC'ı hiçbir zaman teslim almazsınız. Flexa ödemeyi, seçtiğiniz para biriminde sizinle mutabık hale getirir; böylece kripto tarafını onlar yönetir.

Flexa'ın kendi duyurusunda Zcash entegrasyonu, korumalı ZEC ile ödeme yapma olanağı olarak tanımlanıyor. Flexa'ın ödemeleri hangi adres türünde aldığı hiçbir yerde yayımlanmamış.

Ücret, dönüştürme ve fonların gözetimi dâhil, her ödeme için %1'dir ve bunlar için ek ücret alınmaz.

Amerika Birleşik Devletleri'nde ve Temmuz 2026'dan beri 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC'ın Avrupa'da harcanıp harcanamayacağı belirtilmemiş.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, tüccarların Zcash payments ve bağışları kolayca kabul etmesini sağlayan bir kripto ödeme ağ geçididir.*

Korumalı ödeme desteği yoktur. Belgelerinde, Zcash için şeffaf bir adres belirlemeniz gerektiği yazıyor ve bu şekilde özellikle belirttikleri tek coin ZEC. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS sayfalarında fonları saklamadıkları ve özel anahtarları hiçbir zaman ellerinde tutmadıkları yazıyor. İsteğe bağlı bir saklama bakiyesi de vardır; bu nedenle emin olmanız gerekiyorsa hesap ayarlarınızı kontrol edin.

Doğrudan ödeme için ücret %0,5; çoklu para birimi, sabit kur veya “ücreti kullanıcı öder” ödemeleri için %1'dir. Ağ ücretleri bunlara eklenir.

Yasaların yasakladığı yerler dışında dünya çapında kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteğini listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıya alınmıştır; yukarıdaki tarihli bildirime bakın.*

> **Ödemeler askıya alındı — 12 Kasım 2026'da kontrol edildi.** Plisio'ın [ana sayfasında](https://plisio.net/), hizmetin yeniden devreye alınması için çalışmalar sürerken gelen ve giden ödemelerin geçici olarak askıya alındığı belirtiliyor. Fon göndermeden önce sağlayıcıya danışın. Zcash'e özel sayfa şu anda 404 hatası veriyor; bu durum ZEC'ın listeden çıkarıldığını kanıtlamaz. Aşağıdaki ücret, fonların gözetimi ve adres desteği bilgileri en son 29 Temmuz 2026'da incelendi ve yeniden doğrulanmadı.

Hizmeti gözetimli kabul edin. Plisio'ın pazarlama materyallerinde gözetimsiz olduğu söylense de kendi yardım sayfalarında platformda tutulan bakiyeler, soğuk depolama ve para çekme süreci anlatılıyor. Gözetimsiz olduğu iddiası doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf adres kullandığını varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API için %0,5, White Label içinse %1,5 ücret alınır. White Label, kendi sunucunuzda barındırabileceğiniz bir çözüm değil, barındırılan hizmetin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulma nedeni de bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler, Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabınızın olması gerekir.

Cüzdanlar arası transferler ücretsizdir. Tüccar ödemelerinden %0,8 ücret alınır ve bu ücret 5 USD ile sınırlandırılmıştır; Mini Program tüccarları ise %1 öder.

Bu hizmete güvenmeden önce bulunduğunuz yerde kullanılabilir olup olmadığını kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmuyor; ZEC ise 2023'ten beri Fransa, İspanya, İtalya ve Polonya'daki kullanıcılar için listeden çıkarıldı ve AEA'daki hizmeti MiCA kapsamında kesintiye uğradı.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmeyenler

Bu iki hizmet daha önce burada listeleniyordu. Her iki sağlayıcının da güncel para birimi listesi 29 Temmuz 2026'da kontrol edildi ve ikisinde de Zcash artık yer almıyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya güncel para birimleri API'sinde ZEC'i listelemiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API'sinde ZEC'i listelemiyor. Listeden çıkarıldığı duyurulmadığından, nedeni ve tarihi bilinmiyor.

Bunlardan biri Zcash'i yeniden kabul etmeye başlarsa, yeni bir doğrulama tarihiyle tekrar ekleyin.

## Bu sayfanın doğruluğunu korumak

Gizlilik odaklı coin'lere verilen destek sık sık değişir; bu nedenle bu sayfanın doğruluğu en son kontrol edildiği tarihe bağlıdır. Sayfayı gözden geçirirken:

1. Sağlayıcının kendi para birimi listesini veya API'sini kontrol edin. Yukarıda listeden çıkarılan iki işlemci için üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “Zcash destekler” ifadesi genellikle yalnızca şeffaf adresleri kasteder.
3. Tablodaki ve sağlayıcının kendi bölümündeki doğrulama tarihini güncelleyin.
