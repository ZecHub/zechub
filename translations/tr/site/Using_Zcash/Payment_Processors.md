<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment İşlemcileri

Bir satıcı olarak ZEC kabul etmenin yan yana karşılaştırılmış sekiz yolu. Her biri **29 July 2026** tarihinde sağlayıcının kendi sitesi ve API’si üzerinden kontrol edildi. Gizlilik coin’lerine destek sık sık değiştiğinden, entegrasyon yapmadan önce sağlayıcının sitesinden doğrulayın.

## Hangisini seçmeli

En fazla gizlilik ve kontrol için, sitenize biraz kod ekleyebiliyorsanız **BTCPay Server**, kendi sunucunuzda barındırılan bir **CipherPay** veya **Zcash Payment Service** kullanın. Üçü de korumalıdır, açık kaynaklıdır ve fonlarınızı tutmaz.

Çevrimiçi yerine bir dükkânda ödeme almak için **Flexa** kullanın.

Şeffaf ödemelerin kabul edilebilir olduğu, barındırılan bir ağ geçidi için **NOWPayments** kullanın. **Plisio** ödemeleri askıya aldı (aşağıdaki girdisindeki tarihli duyuruya bakın), bu nedenle şimdilik onu seçmeyin.

Tekrar vurgulanması gereken bir uyarı: Yalnızca şeffaf ödemeleri destekleyen bir işlemci, her ödemenin tutarını ve adresini blokzincirde yayımlar. Ayrıca, barındırılan gözetimsiz herhangi bir işlemcide görüntüleme anahtarınızı verirsiniz; böylece şirket, fonları harcayamasa da ödemelerinizi görebilir. Bundan kaçınmanın tek yolu kendi sunucunuzda barındırmaktır.

**ZGo hizmet uyarısı, 29 July 2026.** Kontrol sırasında api.zgo.cash adresindeki ZGo arka ucu tüm uç noktalarda HTTP 503 hatası verdi. Proje terk edilmiş değil ve geliştiricisi bu ay toplulukta etkinlik gösterdi, ancak güvenmeden önce hizmetin çalıştığını doğrulayın.

## Seçenekleri karşılaştırın

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Kartları nasıl okuyabilirsiniz

- **Gözetim** işlemcinin ZEC varlıklarınızı tutup tutmadığını belirtir. Gözetimsiz olması, varlıkların kontrolünüzdeki bir cüzdana gitmesi demektir.
- **Korumalı ZEC**, korumalı havuza ödeme alıp alamayacağınızı belirtir. Yalnızca şeffaf olması, tutarların ve adreslerin blokzincirde herkese açık olduğu anlamına gelir.
- **Kendi sunucunuzda barındırma**, yazılımı arada bir şirket olmadan kendiniz çalıştırıp çalıştıramayacağınızı belirtir.
- **Satıcı ücreti**, her durumda birinin ödediği Zcash ağ ücretlerini kapsamaz.

Bir sağlayıcı bir bilgiyi yayımlamıyorsa, tahmin yürütmek yerine girdide “”belirtilmemiş”” veya “”belgelenmemiş”” yazar. Bu, “”yok”” ile aynı şey değildir.

## [CipherPay](https://www.cipherpay.app)

*Dakikalar içinde Zcash kabul edin, gözetimsiz, alıcı verisi yok, aracı yok.*

CipherPay hizmetine yalnızca görüntüleme anahtarı verirsiniz; böylece ödemeler doğrudan kendi cüzdanınıza gider ve hizmet hiçbir zaman fon tutmaz. Her fatura için yeni bir adres kullanır.

Yalnızca Orchard. Sapling veya şeffaf destek yoktur; depodaki README dosyasında Sapling’den söz edilmesine rağmen.

Ödeme başına %1 ücret alınır; kendiniz çalıştırırsanız hiçbir ücret ödemezsiniz. Tüm sistem, SQLite ile bir Rust ikilisi veya bir Docker imajı olarak kullanılabilen açık kaynaklı bir yazılımdır. KYC yoktur ve alıcıların hesap açması gerekmez.

Entegrasyonlar Shopify, WooCommerce, bir REST API’sini, barındırılan ödeme sayfasını, ödeme bağlantılarını ve yüz yüze kullanım için QR’ı kapsar.

Dikkate almanız gereken iki nokta var. Hizmet Şubat 2026’da kullanıma açıldı ve yayımlanmış bir güvenlik denetimi yok. Barındırılan pakette işletmeci görüntüleme anahtarınızı tutar, dolayısıyla ödemelerinizi görebilir. Kendi sunucunuzda barındırmak bunu önler. Korumalı ödemeler ayrıca kesindir; bu nedenle iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server, açık kaynaklı ve kendi sunucunuzda barındırılan bir kripto para ödeme işlemcisidir.*

Varlıkların kimde tutulduğu açısından en güçlü seçenek. Cüzdan arka ucu yalnızca görüntüleme amaçlıdır; seed veya gizli anahtar tutmadığından, sunucunun güvenliği ihlal edilse bile paranız harcanamaz.

Yalnızca korumalı ödemeleri destekler; Sapling, Orchard ve Birleşik Adresleri kapsar. Şeffaf ödeme seçeneği yoktur, bu nedenle böyle bir seçeneğe güvenerek plan yapmayın.

Kurulum için feat/zec dalındaki btcpay-zcash Docker fork’u ve Zkool veya Zingo gibi bir cüzdandan dışa aktarılan görüntüleme anahtarı gerekir. Varsayılan olarak uzak bir lightwalletd ile iletişim kurar veya Zebra ile lightwalletd’ı kendiniz çalıştırabilirsiniz.

Bilmeniz gereken bir sınırlama var: Eklenti, bir kurulumdaki tüm mağazalar için tek bir Zcash cüzdan kullanır; bu nedenle onu paylaşımlı bir sunucuda çalıştırmayın. Mağaza başına ayrı cüzdanlar üzerinde çalışılıyor.

Yazılımın kendisi ücretsizdir. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

**Son doğrulama:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Çevrimiçi satıcılar için ücretsiz, kendi sunucunuzda barındırılan bir Zcash payment işlemcisi; Docker kapsayıcısı olarak çalıştırılabilir veya Rust crate’i olarak uygulamanıza gömülebilir.*

Andrew Arnott tarafından geliştirilen ücretsiz, açık kaynaklı (MIT) bir işlemci. Arnott bu işlemciyi kendi uygulamasında gerçek ödemeler için zaten kullanıyor.

Yalnızca gelen bir görüntüleme anahtarı (UIVK) tutar. Ödemelerin geldiğini görebilir ancak harcama yapamaz; bu nedenle sunucunun güvenliği ihlal edilse bile fonlarınızı aktaramaz. Anahtar kendi sunucunuzda kalır, dolayısıyla hiçbir şirket ödemelerinizi göremez.

Her ödeme sayfası için Sapling ve Orchard alıcılarına sahip, şeffaf alıcısı olmayan yeni bir birleşik adres oluşturulur. Ödemeler doğrudan kendi cüzdanınıza gider.

Ücret, hesap ve kullanım sayacı yoktur. Zcash ağ ücretlerini ve barındırma maliyetlerinizi ödersiniz.

Yalnızca kendi sunucunuzda barındırılabilir: tek bir Docker kapsayıcısı olarak veya zaten çalıştırdığınız bir uygulamanın içine Rust crate’i olarak ekleyebilirsiniz. Zinciri seçtiğiniz bir lightwalletd sunucusundan okur; bu nedenle tam düğüme ihtiyacınız yoktur.

Kurulum eklentiyle değil, kodla yapılır. Siteniz ödeme sırasında hizmetten bir ödeme adresi ve QR kodu ister; hizmet de para geldiğinde imzalı webhook’lar aracılığıyla sitenize bildirir. JavaScript ve TypeScript arka uçları için bir npm istemcisi ve örnek alabileceğiniz açık kaynaklı bir [demo mağazası](https://github.com/nerdcash/zcash-payment-demo-store) vardır. Shopify veya WooCommerce eklentisi yoktur; bu nedenle sitenizin koduna erişiminiz veya bu erişime sahip bir geliştiriciniz olmalıdır.

Dikkate almanız gerekenler: Yeni bir projedir; deposu Haziran 2026’da oluşturulmuştur, npm istemcisinin sürümü 0.1’dir, henüz etiketlenmiş bir sürümü ve yayımlanmış bir güvenlik denetimi yoktur. API’sinin kendi oturum açma sistemi olmadığından, onu özel bir ağda tutun ve asla internete açmayın. Her korumalı ödemede olduğu gibi, iade için alıcının size bir adres vermesi gerekir.

**Son doğrulama:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo, müşterinizden doğrudan size, üçüncü taraflar olmadan elektronik ödeme yapmanızı sağlayan bir platformdur.*

Tarayıcıda çalıştırdığınız bir kasa; böylece dizüstü bilgisayar, tablet veya telefon ödeme noktası hâline gelir. Ayrıca bir WooCommerce eklentisi ve REST API’si vardır. Vergara Technologies tarafından geliştirilmiş ve Zcash Community Grants tarafından finanse edilmiştir; bu finansman zcashd’den Zebra’e geçişi de kapsar.

Fonlar müşteriden doğrudan cüzdanınıza gider, arada kimse olmaz.

Korumalı ödemeleri destekler; Birleşik Adresler üzerinden Sapling ve Orchard’i kapsar ve ZIP 321’i izler. Güncel kaynakların hiçbiri şeffaf adresleri işlediğini belirtmiyor; bu nedenle bu sayfa artık böyle bir iddiada bulunmuyor.

Gerçek anlamda kendi sunucunuzda barındıramazsınız. ZGo, Zcash altyapısını sizin için çalıştırır ve herhangi bir dağıtım kılavuzu yayımlamaz. Kaynak kod, geliştiricinin kendi Git sunucusunda herkese açıktır; ancak insanların genellikle bulduğu GitLab kopyası, 2022’den kalma eski bir aynadır.

Ücretsiz de değildir. ZGo ön ödemeli oturumlar satar ve WooCommerce için bir Pro oturumu gerekir; ancak fiyatlandırma sayfasına şu anda ulaşılamadığından burada fiyat belirtilmiyor.

**Son doğrulama:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa, müşterilerin kendi gözetimlerindeki cüzdanlarından Zcash dâhil dijital varlıkları perakende satış noktalarında harcamasını sağlayan bir ödeme ağıdır.*

Flexa bir ödeme sayfası ağ geçidi değildir; bu nedenle burada anlatılan diğer seçeneklerle takas edilemez. Müşteri, Zodl gibi Flexa destekli bir cüzdan açar, tek kullanımlık bir kod gösterir ve mağaza kodu tarar. ZEC faturası veya e-ticaret eklentisi yoktur.

Müşteri ödeme anına kadar coin’lerini kendi cüzdanında tutar. Satıcı olarak siz hiçbir zaman ZEC almazsınız. Flexa ödemeyi seçtiğiniz para biriminde size aktarır; kripto tarafını onlar yönetir.

Flexa’in kendi duyurusunda Zcash entegrasyonunun, korumalı ZEC ile ödeme yapmayı sağladığı belirtiliyor. Flexa’in hangi adres türüne ödeme aldığı hiçbir yerde yayımlanmamıştır.

Dönüştürme ve gözetim, ek ücret olmaksızın ödeme başına %1 ücrete dâhildir.

Amerika Birleşik Devletleri’nde ve Temmuz 2026’dan bu yana 37 SEPA ülke ve bölgede kullanılabilir. Özellikle ZEC’in Avrupa’da harcanıp harcanamayacağı belirtilmemiştir.

**Son doğrulama:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments, satıcıların Zcash payments kabul etmesini ve bağış toplamasını kolaylaştıran bir kripto ödeme ağ geçididir.*

Korumalı ödeme desteği yoktur. Belgelerinde Zcash için şeffaf bir adres belirlemeniz söyleniyor ve bu şekilde özellikle belirtilen tek coin ZEC. Aldığınız her ödeme blokzincirde herkese açıktır.

Varsayılan olarak gözetimsizdir. SSS’lerinde fonları saklamadıkları ve özel anahtarları hiçbir zaman tutmadıkları yazıyor. İsteğe bağlı bir gözetimli bakiye bulunduğundan emin olmak istiyorsanız hesap ayarlarınızı kontrol edin.

Doğrudan ödemelerde ücret %0,5; çoklu para birimi, sabit kur veya “”ücreti kullanıcı öder”” ödemelerinde ise %1’dir. Bunlara ağ ücretleri eklenir.

Yasaların yasakladığı yerler dışında dünya genelinde kullanılabilir. Kripto kabul etmeye başlamak için KYC gerekmez; yalnızca itibari para çekmek için gerekir.

**Son doğrulama:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio, Zcash desteği listelemiş bir kripto para ödeme ağ geçididir. Ödeme işleme şu anda askıya alınmıştır; yukarıdaki tarihli duyuruya bakın.*

> **Ödemeler askıya alındı — 12 November 2026 tarihinde kontrol edildi.** Plisio’in [ana sayfasında](https://plisio.net/), hizmeti yeniden işler hâle getirme çalışmaları sürerken gelen ve giden ödemelerin geçici olarak askıya alındığı yazıyor. Fon göndermeden önce sağlayıcıya danışın. Zcash sayfası şu anda 404 hatası veriyor; bu, ZEC’in listeden çıkarıldığı anlamına gelmez. Aşağıdaki ücret, gözetim ve adres desteği ayrıntıları en son 29 July 2026 tarihinde incelendi ve yeniden doğrulanmadı.

Gözetimli olduğunu varsayın. Plisio pazarlama materyallerinde gözetimsiz olduğu söylense de kendi yardım sayfaları platformda tutulan bakiyeleri, soğuk depolamayı ve para çekme sürecini açıklıyor. Gözetimsiz olduğu iddiası doğrulanamadı.

Plisio hangi Zcash adres türlerini kullandığını hiçbir zaman belirtmiyor; bu nedenle aksi doğrulanana kadar şeffaf olduğunu varsayın.

Cüzdan ücretsizdir; ağ geçidi ve API %0,5, White Label ise %1,5 ücrete tabidir. White Label, kendi sunucunuzda barındırma değil, onların barındırılan hizmetinin yeniden markalanmış hâlidir.

Ödeme almak için KYC gerekmez ve kısıtlı ülkelerin listesi yayımlanmamıştır.

**Son doğrulama:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay, Zcash payments destekleyen bir kripto para ödeme platformudur.*

Binance, korumalı adreslerden gönderilen ZEC ödemelerini reddeder. TEX adreslerinin oluşturulma nedeni de bu ret uygulamasıdır.

Tamamen gözetimlidir. Ödemeler, Binance Pay cüzdanları arasında zincir dışında aktarılır ve doğrulanmış bir Binance hesabınızın olması gerekir.

Cüzdandan cüzdana transferler ücretsizdir. Satıcı ödemelerinden %0,8 ücret alınır ve bu ücret en fazla 5 USD’dir; Mini Program satıcıları ise %1 öder.

Güvenmeden önce bulunduğunuz yerde kullanılabilir olup olmadığını kontrol edin. Binance Pay bazı ülkelerde ve sektörlerde sunulmuyor; ZEC ise 2023’ten bu yana Fransa, İspanya, İtalya ve Polonya’daki kullanıcılar için listeden çıkarılmıştır. MiCA kapsamında AEA’daki hizmetlerde de kesintiler yaşanmıştır.

**Son doğrulama:** 2026-07-29

## Artık ZEC kabul etmiyorlar

Bu iki sağlayıcı daha önce burada listeleniyordu. Her sağlayıcının güncel para birimi listesi 29 July 2026 tarihinde kontrol edildi ve Zcash ikisinde de artık yer almıyor.

**CoinPayments**, v2 coin listesinde, eski listesinde veya canlı para birimleri API’sinde ZEC’i listelemiyor; Zcash makalesi de artık ana sayfaya yönlendiriyor.

**CoinGate**, desteklenen para birimleri sayfasında veya herkese açık API’sinde ZEC’i listelemiyor. Listeden çıkarıldığına dair bir duyuru yapılmadığından nedeni ve tarihi bilinmiyor.

Sağlayıcılardan biri Zcash’i yeniden kabul etmeye başlarsa, güncel bir doğrulama tarihiyle yeniden ekleyin.

## Bu sayfanın doğruluğunu koruma

Gizlilik coin’lerine destek değişebilir; bu nedenle bu sayfanın doğruluğu en son ne zaman kontrol edildiğine bağlıdır. İnceleme yaparken:

1. Sağlayıcının kendi para birimi listesini veya API’sini kontrol edin. Yukarıda listeden çıkarılan iki işlemci için üçüncü taraf listeleri güncel değildi.
2. Hangi Zcash adres türlerinin desteklendiğini kontrol edin. “”Zcash destekler”” ifadesi genellikle yalnızca şeffaf adreslerin desteklendiği anlamına gelir.
3. Tablodaki ve sağlayıcının kendi bölümündeki doğrulama tarihini güncelleyin.
