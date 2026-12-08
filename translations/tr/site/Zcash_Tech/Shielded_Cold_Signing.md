# Korumalı Soğuk İmzalama

> **Temel fikir:** Bir eşlikçi cüzdan, korumalı bir işlemi oluşturmak ve izlemek için ihtiyaç duyduğu bilgileri görür. Harcama onaylama yetkisi yalnızca donanım cüzdanında bulunur. Korumalı soğuk imzalamanın bütün amacı bu ayrımdır.

## Kısaca

- Soğuk imzalama, harcama anahtarını donanım cüzdanında tutar ve çevrimiçi eşlikçi cüzdanın diğer her şeyi yapmasına olanak tanır.
- Eşlikçi cüzdanda bir görüntüleme anahtarı (viewing key, UFVK) bulunur. Korumalı etkinliğinizi görebilir ve işlemleri hazırlayabilir, ancak bir harcamayı imzalayamaz.
- İşlemler iki cihaz arasında PCZT (Kısmen Oluşturulmuş Zcash İşlem) biçiminde aktarılır. Cihaz işlemi denetler, imzalar ve geri gönderir.
- Günümüzde korumalı soğuk imzalama Ledger, Keystone ve Hito ile çalışıyor ve bu üçü de Ironwood'e uyum sağlıyor.

## Cihaza göre durum

| Cihaz | Eşlikçi cüzdan | Eşlikçi cüzdana bağlantı | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; eski Zondax uygulaması kullanımdan kaldırılıyor | USB veya Bluetooth | Yalnızca Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR kodları (ağ bağlantısı kesik) | Firmware 3.0.2 veya üzeri |
| Hito | Hito'in kendi Android cüzdanı | QR kodları ve Bluetooth | Geliştirme aşamasında |

## İş neden bölünüyor?

Korumalı bir işlem, şeffaf bir işlemden daha fazla kaynak gerektirir. İşlemde note'lar, nullifier'lar, sıfır bilgi kanıtları (zero-knowledge proofs) ve imzalar bulunur. Donanım cüzdanının belleği ve işlem gücü sınırlı olduğundan tüm işlemleri kendi başına yapmamalıdır. Soğuk imzalama, işleri hangi bileşenin güvenilir olması gerektiğine göre böler:

| Adım | Ne yapar? | Nerede çalışır? |
|---|---|---|
| Oluşturma | Harcanacak note'ları seçer, girdileri, çıktıları ve ücretleri ayarlar, nullifier'ları türetir | Eşlikçi cüzdan |
| Kanıtlama | Sıfır bilgi kanıtını oluşturur (Halo 2, Orchard ve Ironwood için; Sapling için Groth16) | Eşlikçi cüzdan |
| İmzalama | Harcamaya yetki veren imzayı üretir | Donanım cüzdanı |

Kanıtlama ve imzalama farklı işlemlerdir. Kanıt, işlemin protokol kurallarına uyduğunu gösterir. İmza, sahibinin bu belirli transferi onayladığını gösterir. Kanıtlama maliyetlidir ve gizli bir yetki gerektirmez. İmzalama ise ucuzdur ve harcama anahtarını gerektirir; bu nedenle cihazda yapılmalıdır.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Anahtarlar: Eşlikçi cüzdan neleri bulundurabilir, neleri bulunduramaz?

Her korumalı havuz, anahtarlarını tek bir kökten ağaç biçiminde türetir. Harcama yetkisi ve görüntüleme olanağı birbirinden ayrı iki daldır ve türetme yalnızca tek yönde yapılabilir: Görüntüleme anahtarı, harcama anahtarına dönüştürülemez.

- **Harcama anahtarı.** Harcamalara yetki verir. Soğuk imzalamada donanım cüzdanının içinde kalır ve hiçbir zaman dışa aktarılmaz.
- **Tam görüntüleme anahtarı (FVK), Birleşik Full Viewing Key (UFVK) olarak paylaşılır.** Harcama anahtarından türetilir. Yazılımın, giden ödemeler de dahil olmak üzere cüzdanın korumalı etkinliğini algılayıp çözmesine ve bakiyeleri hesaplamasına olanak tanır. Harcamaya yetki veremez.
- **Çeşitlendirilmiş adresler.** Birçok ilişkilendirilemez adres tek bir görüntüleme anahtarını paylaşır; bu nedenle daha fazla adres oluşturmak tarama işini artırmaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling ve Orchard anahtar türetme: Harcama anahtarı, harcamaya yetki veren bir anahtara ve tam görüntüleme anahtarına dallanır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash protokol düzeyinde bu ikisini zaten birbirinden ayırır; bu nedenle donanım cüzdanı üreticileri kendi yapılarını icat etmek yerine mevcut yapıdan yararlanır.

> **Gizlilik uyarısı.** UFVK'yı bulunduran bir eşlikçi cüzdan paranızı çalamaz, ancak korumalı etkinliğinizin tümünü görebilir. Bu cüzdanda yalnızca “kamuya açık bilgiler” değil, görüntüleme yetkisi bulunur. Yalnızca güvendiğiniz eşlikçi yazılımları yükleyin.

## Anahtar yalıtımı

Anahtar yalıtımı, harcamaya yetki verebilen anahtarların donanım cüzdanından hiçbir zaman çıkmaması anlamına gelir. Eşlikçi cüzdanı çalıştıran bilgisayar veya telefon ele geçirilirse saldırgan yaptıklarınızı izleyebilir ya da imzalanmadan önce imzasız bir işlemi değiştirebilir; ancak harcama anahtarını cihazdan çıkaramaz. Bu nedenle cihaz, eşlikçi cüzdanın gönderdiği her şeyi imzalamak yerine neyi imzalamak üzere olduğunu size göstermeli ve işlemi kendisi doğrulamalıdır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Anahtar yalıtımı: Eşlikçi cüzdan işlemi hazırlar ve yalnızca donanım cüzdanı imzalayabilir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: Aktarım biçimi

PCZT, Kısmen Oluşturulmuş Zcash İşlem anlamına gelir. İşlemi oluşturan katılımcılar arasında aktarılmasını sağlayan standart bir kapsayıcıdır. Böylece güçlü bir bilgisayar işlemi oluşturup kanıtlarken, kısıtlı bir cihaz yalnızca denetleyip imzalar.

| # | Rol | Ne yapar? |
|---|---|---|
| 1 | Oluşturucu | İşlem sürümü, konsensüs dalı kimliği ve havuz işaretleri gibi genel verilerle PCZT'i başlatır |
| 2 | Oluşturucu | Şeffaf, Sapling, Orchard veya Ironwood havuzlarına yönelik amaçlanan girdileri ve çıktıları ekler |
| 3 | Girdi-Çıktı Sonlandırıcısı | Girdilerin ve çıktıların tamamlandığını bildirir, bağlayıcı imza verilerini hesaplar ve gerektiğinde sahte harcamaları imzalar |
| 4 | Güncelleyici | Görüntüleme anahtarları, anchor'lar ve Merkle tanıkları gibi sonraki roller için bağlam ekler |
| 5 | Kanıtlayıcı ve İmzacı | Kanıtı ve imzaları oluşturur. Güncel PCZT sürümlerinde bu iki rol birbirinden bağımsızdır ve sırayla ya da paralel olarak çalıştırılabilir |
| 6 | Birleştirici | Farklı cihazlar aynı işlem üzerinde çalıştığında PCZT'leri birleştirir |
| 7 | Harcama Sonlandırıcısı ve Çıkarıcısı | Gerekli her şeyin mevcut olduğunu denetler, ara verileri çıkarır ve yayınlanmaya hazır son işlemi oluşturur |

Bir imzacı, gelişigüzel bir veri yığınını kabul edip imzalayamaz. Bellek ve firmware boyutu üzerindeki katı sınırlara uyarken, imzaladığı şeyin onaylamayı amaçladığınız işlemle eşleştiğini doğrulamak için tutarlar ve alıcı adresleri gibi yeterli veriye ihtiyaç duyar. Kanıtlamayı devretmek, kanıtlayıcının note değerlerini, alıcıları ve kriptografik taahhütleri görmesi anlamına da gelir; ancak harcama yetkisini hiçbir zaman elde edemez.

İki teklif, aynı kısıtlamayı farklı yönlerden ele alıyor: Açık kaynaklı donanım cüzdanları için sabit süreli bir kanıtlama işlem hattına yönelik bir araştırma hibesi ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) ve önerilen [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381). Bu, ağ bağlantısı kesik bir ortamda PCZT aktaran açık kaynaklı bir imzalayıcıdır. İkisi de teklif aşamasındadır; henüz kullanıma sunulmuş ürün değildir.

Haziran 2026'da önerilen, ortak bir PCZT birlikte çalışabilirlik test paketine yönelik teklif Zcash Community Grants tarafından finanse edilmedi. Bu nedenle uygulamalar arasında bugün ortak bir test paketi bulunmuyor ([forum thread](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger cihazlarında anahtar materyalini ana bilgisayardan yalıtılmış olarak tutan bir Secure Element bulunur. Ledger cihazında her para birimi için ayrı bir uygulama gerekir ve Zcash için şimdiye kadar iki uygulama bulunuyordu.

**Eski uygulama: Zondax “Zcash Shielded”.** Üçüncü taraf bir geliştirici olan Zondax tarafından oluşturulmuş ve Zkool gibi eşlikçi cüzdanlarla kullanılmıştır. Ledger, uygulamayı 5 Kasım 2026'da sunmayı bırakacağını duyurdu ve kullanıcılara bu tarihten önce fonlarını taşımalarını söyledi. Güncel durumu için Ledger destek sayfalarını kontrol edin.

**Yerel destek: Ledger Wallet Desktop.** Eylül 2026'dan bu yana Ledger Wallet Desktop, korumalı Zcash işlemlerini doğrudan destekliyor ve her transfer Ledger cihazında onaylanıyor. Yalnızca ZEC içinde tutulan Ironwood fonlarını destekliyor. Orchard veya Sapling fonlarını göstermez ya da yönetmez. Özgün sayfaya göre bu özellik, Ledger Wallet Desktop 4.21 veya üzerini ve Zcash cihaz uygulaması 3.9.4 veya üzerini gerektiriyor; korumalı-korumalı transferleri, korumalı havuza aktarmayı, korumalı havuzdan çıkarmayı ve memo'ları destekliyor. Korumalı ZEC henüz Ledger mobil uygulamasında bulunmuyor.

**Cihazdan dışarı çıkanlar.** Ledger Zcash uygulaması, UFVK veya Orchard FVK biçiminde bir görüntüleme anahtarını dışa aktarabilir. Harcama anahtarını geri gönderen bir işlevi yoktur. Bilgisayar, eşitleme ve bakiye takibi için UFVK'yı saklar. Cihaz, harcama yetkilendirme imzasını üretir ve ana bilgisayar yalnızca bu imzayı alır. Kanıtlama, bağlayıcı imza ve son birleştirme işlemlerini ana bilgisayar gerçekleştirir.

**Hesap uyumluluğu.** Eski uygulama, korumalı hesaplar için farklı bir türetme şeması kullanıyordu; bu nedenle bu uygulamayla oluşturulan Sapling hesapları yeni uygulamada doğrudan yeniden oluşturulamaz. Eski uygulamanın kullanımdan kaldırılması, onu kullananlar için bu nedenle önemlidir.

**Zkool.** Zkool, artık güncelleme almayan Ywallet uygulamasının yerini almıştır ve Ledger cihazlarıyla iletişim kurmak için Zondax uygulamasına dayanıyordu. Erişebildiğim kaynaklarda, eski uygulama kullanımdan kalktıktan sonra Zkool'in Ledger cihazlarına nasıl bağlanacağı belirtilmiyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone ve Hito: Eşlikçi cüzdanın aldığı ve cihazda kalanlar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone, ağ bağlantısı kesik çalışan bir donanım cüzdanıdır: İmzalama sırasında eşlikçi cüzdanla yalnızca QR kodları üzerinden veri alışverişi yapar; kablo veya kablosuz bağlantı kullanmaz.

Keystone'i Zodl (eski adıyla Zashi) gibi bir eşlikçi cüzdana bağladığınızda UFVK, Keystone'ten uygulamaya aktarılır. Uygulama, gelen korumalı işlemleri bulmak, bakiyeleri hesaplamak ve korumalı etkinliği okumak için bu anahtarı kullanır. Seed ve harcama anahtarları Keystone içinde kalır ve cihazdan çıkan hiçbir bilgi fonları taşımaya yetmez. Bu nedenle bu eşleştirme, korumalı soğuk saklama sayılır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone, görüntüleme anahtarını QR kodu olarak eşlikçi uygulamaya gönderir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Harcama yapmak için eşlikçi cüzdan işlemi oluşturur ve imzalanmamış bir QR kodu gösterir. Keystone bu kodu tarar, ayrıştırır ve ayrıntıları doğrulamanız için ekranında gösterir; ardından imzalar ve imzalanmış sonucu uygulamanın yayınlaması için QR kodu olarak geri gönderir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone harcama akışı: İmzalanmamış QR kodu cihaza, imzalanmış QR kodu uygulamaya geri gönderilir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwood için Keystone'in geçiş kılavuzu, Cypherpunk firmware'i olan Keystone 3 Pro üzerinde 3.0.2 veya üzeri firmware gerektiğini belirtiyor. Bu firmware'e geçtikten sonra Multi-Coin veya Bitcoin-Only firmware'ine geri dönemezsiniz. Firmware 3.0.2, Zcash için toplu PCZT imzalama özelliğini ekliyor. Kılavuz, eşlikçi cüzdan olarak Zodl 3.9.0 veya üzerini, Vizor 0.0.39 veya üzerini ve Noir'i belirtiyor. Ayrıca Orchard fonlarının süresinin dolmadığını ve geçiş için son tarih bulunmadığını söylüyor. Keystone'in [Ironwood geçiş kılavuzuna](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) bakın.

## Hito

Hito benzer bir modeli izler, ancak kendi Android cüzdanıyla birlikte gelir. Donanım hesabı ayarlanırken uygulama UFVK'yı, Birleşik Adresi, ZIP-32 seed parmak izini ve ağı alır. Seed parmak izi yalnızca hangi hesabın hangisi olduğunu belirler ve harcama yetkisi vermez. Uygulama seed'i veya harcama anahtarlarını hiçbir zaman almaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito kurulumu: Android uygulaması görüntüleme anahtarını, adresi, seed parmak izini ve ağı alır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hito'in yayımladığı geliştirme kilometre taşlarına göre, imzalanmamış PCZT'i oluşturma, dışa aktarma, çevrimdışı imzalama ve imzalanmış PCZT'i geri içe aktarma iş akışı çalışır durumdadır. Bu iş akışında Bluetooth aktarımı ve imzalanmış PCZT'in BBQr QR dışa aktarımı da bulunur. Bu sayfa en son incelendiğinde kararlı firmware ve daha geniş kapsamlı bir sürüm hâlâ geliştirme aşamasındaydı.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito imzalama akışı: Uygulama PCZT'i oluşturur, Hito çevrimdışı imzalar ve uygulama imzalanmış PCZT'i içe aktarır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood imzacıları nasıl etkiledi?

Ironwood (NU6.3), 28 Temmuz 2026'da 3.428.143 numaralı blokta etkinleşti. Orchard protokolü temel alınarak oluşturulmuş, kendine ait kriptografik taahhüt ağacı, nullifier kümesi ve değer havuzu bulunan yeni bir korumalı havuzdur. Orchard artık yalnızca harcama içindir; bu nedenle yeni korumalı fonlar Ironwood'e gider. Nedenini öğrenmek için [Ironwood](/zcash-tech/ironwood) sayfasına bakın.

Donanım cüzdanları için bunun anlamı şudur:

- **Görüntüleme anahtarları çalışmaya devam eder.** [ZIP 326](https://zips.z.cash/zip-0326), bir alıcıyı ve gelen görüntüleme anahtarını tek bir havuza değil, Orchard protokolüne bağlar; böylece aynı anahtar hem Orchard hem de Ironwood note'larını çözer. Cüzdanların ve cihazların yeni havuzu desteklemek için yine de güncellenmesi gerekiyordu.
- **Yeni bir PCZT sürümü.** Özgün sayfaya göre Ironwood, ayrı bir Ironwood paketi, 6. sürüm işlemleri ve yeni bir sighash içeren PCZT v2'yi ekledi. Bu sighash'te Orchard ve Ironwood anchor'ları kapsam dışı bırakılır; bu nedenle cihaz, eşlikçi cüzdanın onayladığını söylediği değere güvenmek yerine sighash'i kendisi yeniden hesaplamalıdır. Yalıtım modeli değişmedi: Cihaz yine yalnızca harcama yetkilendirme imzasını döndürür.
- **Geçiş, çok sayıda imza gerektirir.** Havuzlar arasında aktarılan tutar açıktır; bu nedenle cüzdanlar geçişi zaman içinde birden fazla işleme bölebilir. Donanım cüzdanlarında toplu PCZT imzalamanın önemi buradan gelir. Keystone kılavuzu, Zodl'in “Gizliliği Koruyarak Geçiş Yap” seçeneğini açıklıyor. Bu seçenek, bakiyeyi standart tutarlara böler ve yayınları zamana yayar. Kılavuz ayrıca tüm bakiyenin tek bir işlemde geçirilmesinin toplam tutarı açığa çıkardığını belirtiyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Donanım cüzdanı desteğinin Sapling'ten Orchard'e ve ardından Ironwood'e geçişi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Sık sorulan sorular

<FaqItem q="Eşlikçi cüzdan fonlarımı harcayabilir mi?">

Hayır. Eşlikçi cüzdanda, etkinliği görebilen ancak harcama yetkilendirme imzası oluşturamayan bir görüntüleme anahtarı bulunur. Bunu yalnızca donanım cüzdanı yapabilir.

</FaqItem>

<FaqItem q="Eşlikçi cüzdan bakiyemi ve işlemlerimi görebilir mi?">

Evet. UFVK, kapsadığı havuzlardaki giden ödemeler de dahil olmak üzere tüm korumalı etkinliği açığa çıkarır. Soğuk imzalama fonlarınızı korur; eşlikçi uygulamadan gizliliğinizi değil.

</FaqItem>

<FaqItem q="Bilgisayarımda kötü amaçlı yazılım varsa ne olur?">

Saldırgan yaptıklarınızı izleyebilir veya imzasız bir işlemi değiştirebilir. Koruma, cihazın ekranıdır: Cihaz işlemi kendi başına doğrulayıp imzaladığı için tutarı ve alıcıyı ekrandan kontrol edin.

</FaqItem>

<FaqItem q="Donanım cüzdanı neden her şeyi yapamıyor?">

Korumalı kanıtlar, imzalama cihazında bulunandan daha fazla bellek ve işlem gücü gerektirir. Kanıtlama gizli bir yetki gerektirmediğinden bunu eşlikçi cüzdan yapar; cihaz ise yalnızca imzalar.

</FaqItem>

<FaqItem q="Ledger uygulaması değişikliğiyle ilgili bir şey yapmam gerekiyor mu?">

Eski Zondax “Zcash Shielded” uygulamasını kullandıysanız Ledger, uygulamayı 5 Kasım 2026'da sunmayı bırakacağını söyledi ve fonları bu tarihten önce taşımanızı önerdi. Ledger Wallet Desktop yalnızca Ironwood ZEC fonlarını destekliyor; bu nedenle Sapling veya Orchard fonlarınızı taşımadan önce Ledger destek sayfalarını kontrol edin.

</FaqItem>

## Kaynaklar

- [Keystone: Zcash Ironwood geçiş kılavuzu](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Ledger Wallet Desktop'ta özel ZEC bakiyenizi kullanma](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger ve Zcash için ileriye dönük bir yol (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: Güncellenmiş cüzdanlar ve kütüphaneler (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito donanım cüzdanı hibe başvurusu (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## İlgili sayfalar

- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - Görüntüleme anahtarının neler yapıp neler yapamayacağı
- [Ironwood](/zcash-tech/ironwood) - Benimsenmesi donanım cüzdanı desteğini değiştiren havuz
- [Halo](/zcash-tech/halo) - Orchard ve Ironwood arkasındaki kanıt sistemi
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing) - Eşlikçi cüzdanın note'larınızı nasıl bulduğu
