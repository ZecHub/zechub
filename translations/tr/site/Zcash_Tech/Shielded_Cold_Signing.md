# Korumalı Çevrimdışı İmzalama

> **Temel fikir:** eşlikçi cüzdan, korumalı bir işlemi oluşturup izlemek için gerekenleri görür. Harcama onaylama yetkisi yalnızca donanım cüzdanındadır. Korumalı çevrimdışı imzalamanın temel amacı bu ayrımdır.

## Kısaca

- Çevrimdışı imzalama, harcama anahtarını donanım cüzdanında tutar ve diğer her şeyi çevrimiçi eşlikçi cüzdanın yapmasını sağlar.
- Eşlikçi cüzdan bir görüntüleme anahtarı (viewing key) (UFVK) tutar. Korumalı etkinliğinizi görebilir ve işlemleri hazırlayabilir, ancak harcamayı imzalayamaz.
- İşlemler iki taraf arasında bir PCZT (Kısmen Oluşturulmuş Zcash İşlem) olarak aktarılır. Cihaz işlemi denetler, imzalar ve geri gönderir.
- Bugün korumalı çevrimdışı imzalama Ledger, Keystone ve Hito ile çalışıyor ve üçü de Ironwood'e uyarlanıyor.

## Cihaza göre durum

| Cihaz | Eşlikçi cüzdan | Eşlikçi cüzdana bağlantı | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; eski Zondax uygulaması kullanımdan kaldırılıyor | USB veya Bluetooth | Yalnızca Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR kodları (ağ bağlantısı kesik) | 3.0.2 veya daha yeni ürün yazılımı |
| Hito | Hito'ın kendi Android cüzdanı | QR kodları ve Bluetooth | Geliştirme aşamasında |

## İşler neden bölünüyor?

Korumalı bir işlem, şeffaf bir işlemden daha karmaşıktır. Note'lar, nullifier'lar, sıfır bilgi kanıtları ve imzalar içerir. Donanım cüzdanının belleği ve işlem gücü sınırlıdır; bu nedenle bütün işlemleri onun yapması beklenmemelidir. Çevrimdışı imzalama, işleri neye güvenilmesi gerektiğine göre böler:

| Adım | Yaptığı iş | Çalıştığı yer |
|---|---|---|
| Oluşturma | Harcanacak note'ları seçer, girdileri, çıktıları ve ücretleri belirler, nullifier'ları türetir | Eşlikçi cüzdan |
| Kanıtlama | Sıfır bilgi kanıtını oluşturur (Halo 2, Orchard ve Ironwood için; Sapling için Groth16) | Eşlikçi cüzdan |
| İmzalama | Harcamayı yetkilendiren imzayı üretir | Donanım cüzdanı |

Kanıtlama ve imzalama farklı işlerdir. Kanıt, işlemin protokol kurallarına uygun olduğunu gösterir. İmza, sahibinin bu belirli aktarımı onayladığını gösterir. Kanıtlama maliyetlidir ve gizli bir yetki gerektirmez. İmzalama ucuzdur ve harcama anahtarını gerektirir; bu nedenle cihazda yapılmalıdır.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Anahtarlar: Eşlikçi cüzdan neleri alabilir, neleri alamaz?

Her korumalı havuz, anahtarlarını tek bir kökten bir ağaç yapısı olarak türetir. Harcama yetkisi ve görüntüleme yeteneği iki ayrı daldır ve türetme yalnızca tek yönde yapılabilir: Görüntüleme anahtarı tekrar harcama anahtarına dönüştürülemez.

- **Harcama anahtarı.** Harcamaları yetkilendirir. Çevrimdışı imzalamada donanım cüzdanının içinde kalır ve hiçbir zaman dışa aktarılmaz.
- **Tam görüntüleme anahtarı (FVK), Birleşik Full Viewing Key (UFVK) olarak paylaşılır.** Harcama anahtarından türetilir. Yazılımın cüzdanın giden ödemeler dâhil korumalı etkinliğini algılayıp şifresini çözmesini ve bakiyeleri hesaplamasını sağlar. Harcamayı yetkilendiremez.
- **Çeşitlendirilmiş adresler.** Birçok ilişkilendirilemez adres tek bir görüntüleme anahtarını paylaşır; bu nedenle daha fazla adres üretmek tarama işini artırmaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling ve Orchard içinde anahtar türetme: Harcama anahtarı, harcamayı yetkilendiren bir anahtara ve tam görüntüleme anahtarına dallanır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash protokol düzeyinde bu iki işlevi zaten birbirinden ayırır; bu nedenle donanım cüzdanı üreticileri kendi yapılarını icat etmek yerine mevcut yapıdan yararlanır.

> **Gizlilik uyarısı.** UFVK'yı tutan eşlikçi cüzdan paranızı çalamaz, ancak korumalı etkinliğinizin tamamını görebilir. Bu, yalnızca “herkese açık bilgiler” değil, görüntüleme yetkisidir. Yalnızca güvendiğiniz eşlikçi cüzdan yazılımını yükleyin.

## Anahtarların yalıtılması

Anahtarların yalıtılması, harcamayı yetkilendirebilen anahtarların donanım cüzdanından hiçbir zaman çıkmaması demektir. Eşlikçi cüzdanı çalıştıran bilgisayar veya telefon ele geçirilirse saldırgan ne yaptığınızı izleyebilir ya da imzalanmadan önce imzasız bir işlemi değiştirebilir; ancak harcama anahtarını cihazdan çıkaramaz. Bu nedenle cihaz, eşlikçi cüzdanın gönderdiği her şeyi imzalamak yerine neyi imzalamak üzere olduğunu size göstermeli ve işlemi kendisi doğrulamalıdır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Anahtarların yalıtılması: Eşlikçi cüzdan işlemi hazırlar ve yalnızca donanım cüzdanı imzalayabilir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: aktarım biçimi

PCZT, Kısmen Oluşturulmuş Zcash İşlem anlamına gelir. İşlemi oluşturan katılımcılar arasında işlemi taşıyan standart bir kapsayıcıdır; böylece güçlü bir bilgisayar işlemi oluşturup kanıtlarken, kaynakları kısıtlı bir cihaz yalnızca denetleyip imzalayabilir.

| # | Rol | Yaptığı iş |
|---|---|---|
| 1 | Oluşturucu | İşlem sürümü, konsensüs dalı kimliği ve havuz bayrakları gibi genel verilerle PCZT'i başlatır |
| 2 | Kurucu | Şeffaf, Sapling, Orchard veya Ironwood havuzlarına ilişkin amaçlanan girdileri ve çıktıları ekler |
| 3 | Girdi/Çıktı Sonlandırıcısı | Girdi ve çıktıların tamamlandığını bildirir, bağlayıcı imza verilerini hesaplar ve gerektiğinde sahte harcamaları imzalar |
| 4 | Güncelleyici | Görüntüleme anahtarları, anchor'lar ve Merkle tanıkları gibi sonraki roller için gereken bağlamı ekler |
| 5 | Kanıtlayıcı ve İmzalayıcı | Kanıtı ve imzaları üretir. Mevcut PCZT sürümlerinde bu iki rol birbirinden bağımsızdır ve sırayla ya da paralel çalışabilir |
| 6 | Birleştirici | Farklı cihazlar aynı işlem üzerinde çalıştığında PCZT'leri birleştirir |
| 7 | Harcama Sonlandırıcısı ve Çıkarıcısı | Gerekli her şeyin mevcut olduğunu denetler, ara verileri çıkarır ve yayınlanmaya hazır son işlemi üretir |

Bir imzalayıcı rastgele bir veri yığınını kabul edip imzalayamaz. Bellek ve ürün yazılımı boyutuna ilişkin katı sınırlar içinde kalırken, imzaladığı şeyin onaylamayı amaçladığınız işlemle (örneğin tutarlar ve alıcı adresleriyle) eşleştiğini doğrulamak için yeterli veriye ihtiyaç duyar. Kanıtlama işini devretmek, harcama yetkisini hiçbir zaman elde etmese de kanıtlayıcının note değerlerini, alıcıları ve kriptografik taahhütleri göreceği anlamına da gelir.

İki öneri aynı kısıtı farklı açılardan ele alıyor: Açık kaynaklı donanım cüzdanları için sabit zamanlı bir kanıtlama hattına yönelik bir araştırma hibesi ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) ve PCZT'ı ağ bağlantısının kesik olduğu bir ortamdan geçiren açık kaynaklı bir imzalayıcı olan önerilen [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381). İkisi de öneridir, piyasaya sürülmüş ürün değildir.

Haziran 2026'da sunulan, ortak bir PCZT birlikte çalışabilirlik test paketi oluşturma önerisine Zcash Community Grants tarafından fon sağlanmadı; dolayısıyla bugün uygulamalar arasında ortak bir test paketi bulunmuyor ([forum başlığı](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger cihazlarında anahtar materyalini ana bilgisayardan yalıtılmış biçimde tutan bir Secure Element bulunur. Bir Ledger cihazı her para birimi için ayrı bir uygulama gerektirir ve Zcash'in iki uygulaması oldu.

**Eski uygulama: Zondax “Zcash Shielded”.** Üçüncü taraf bir geliştirici olan Zondax tarafından geliştirildi ve Zkool gibi eşlikçi cüzdanlarla kullanıldı. Ledger, 5 Kasım 2026'da uygulamayı sunmayı bırakacağını duyurdu ve kullanıcılara bu tarihten önce fonlarını taşımalarını söyledi. Güncel durumu için Ledger'ın destek sayfalarını kontrol edin.

**Yerleşik destek: Ledger Wallet Desktop.** Eylül 2026'dan bu yana Ledger Wallet Desktop, korumalı Zcash işlemlerini doğrudan destekliyor ve her aktarım Ledger cihazında onaylanıyor. Yalnızca Ironwood içinde tutulan ZEC fonlarını kapsıyor. Orchard veya Sapling fonlarını göstermez ya da yönetmez. Özgün sayfaya göre Ledger Wallet Desktop 4.21 veya daha yenisi ve Zcash cihaz uygulaması 3.9.4 veya daha yenisi gerekiyor; ayrıca özelden özele aktarımları, korumalı havuza aktarmayı, korumalı havuzdan çıkarmayı ve memoları destekliyor. Korumalı ZEC henüz Ledger mobil uygulamasında bulunmuyor.

**Cihazdan neler çıkar?** Ledger Zcash uygulaması, UFVK veya Orchard FVK olarak bir görüntüleme anahtarını dışa aktarabilir. Harcama anahtarını geri gönderen bir işlevi yoktur. Bilgisayar, eşzamanlama ve bakiye takibi için UFVK'yı saklar. Cihaz harcama yetkilendirme imzasını üretir ve ana bilgisayar yalnızca bu imzayı alır. Kanıtlama, bağlayıcı imza ve son birleştirme işlemlerini ana bilgisayar yapar.

**Hesap uyumluluğu.** Eski uygulama, korumalı hesaplar için farklı bir türetme yöntemi kullandığından bu uygulamadaki Sapling hesapları yeni uygulamada doğrudan yeniden oluşturulamaz. Bu nedenle eski uygulamanın kullanımdan kaldırılması, onu kullanan herkes için önemlidir.

**Zkool.** Zkool, güncelleme almayı bırakan Ywallet'ın yerini aldı ve Ledger cihazlarıyla iletişim kurmak için Zondax uygulamasına ihtiyaç duyuyordu. Erişebildiğim kaynaklarda eski uygulama kullanımdan kalktıktan sonra Zkool'ın Ledger cihazlarına nasıl bağlanacağı belirtilmiyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone ve Hito: Eşlikçi cüzdanın aldığı ve cihazda kalanlar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone, ağ bağlantısı kesik çalışan bir donanım cüzdanıdır: İmzalama sırasında eşlikçi cüzdanla yalnızca QR kodları üzerinden veri alışverişi yapar; kablolu veya kablosuz bağlantı kullanmaz.

Keystone'ı Zodl gibi bir eşlikçi cüzdana bağladığınızda (önceden Zashi olarak biliniyordu), UFVK Keystone'tan uygulamaya aktarılır. Uygulama bu anahtarı gelen korumalı işlemleri bulmak, bakiyeleri hesaplamak ve korumalı etkinliği okumak için kullanır. Tohum ve harcama anahtarları Keystone içinde kalır; cihazdan çıkan hiçbir şey fonları taşımaya yetmez. Bu nedenle bu eşleştirme, korumalı çevrimdışı saklama sayılır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone, görüntüleme anahtarını QR kodu olarak eşlikçi uygulamaya gönderir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Harcama yapmak için eşlikçi cüzdan işlemi oluşturur ve imzalanmamış bir QR kodu gösterir. Keystone kodu tarar, ayrıştırır, doğrulamanız için ayrıntıları ekranında gösterir, imzalar ve imzalı sonucu uygulamanın yayınlaması için QR kodu olarak geri gönderir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone harcama akışı: İmzalanmamış QR kodu cihaza, imzalı QR kodu uygulamaya geri gönderilir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwood için Keystone'ın geçiş kılavuzu, Keystone 3 Pro'da 3.0.2 veya daha yeni ürün yazılımı gerektiğini belirtiyor; bu, Cypherpunk ürün yazılımıdır. Buna geçtikten sonra Multi-Coin veya Bitcoin-Only ürün yazılımına geri dönemezsiniz. 3.0.2 ürün yazılımı, Zcash için toplu PCZT imzalamayı ekler. Kılavuzda eşlikçi cüzdanlar olarak Zodl 3.9.0 veya üzeri, Vizor 0.0.39 veya üzeri ve Noir belirtiliyor; ayrıca Orchard fonlarının süresinin dolmadığı ve geçiş için son tarih olmadığı söyleniyor. Keystone'ın [Ironwood geçiş kılavuzuna](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) bakın.

## Hito

Hito benzer bir model izliyor, ancak kendi Android cüzdanıyla birlikte sunuluyor. Donanım hesabı kurulurken uygulama UFVK'yı, Birleşik Adresi, ZIP-32 tohum parmak izini ve ağı alıyor. Tohum parmak izi yalnızca hangi hesabın hangisi olduğunu belirler ve harcama yetkisi vermez. Uygulama tohumu veya harcama anahtarlarını hiçbir zaman almaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito kurulumu: Android uygulaması görüntüleme anahtarını, adresi, tohum parmak izini ve ağı alır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hito'ın yayımladığı geliştirme kilometre taşlarına göre imzalanmamış PCZT'i oluşturma, dışa aktarma, çevrimdışı imzalama ve imzalı PCZT'i geri içe aktarma iş akışı çalışır durumda; Bluetooth aktarımı ve imzalı PCZT'in BBQr QR koduyla dışa aktarımı da destekleniyor. Bu sayfa son incelendiğinde kararlı ürün yazılımı ve daha geniş kapsamlı bir sürüm hâlâ geliştirme aşamasındaydı.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito imzalama akışı: Uygulama PCZT'i oluşturur, Hito çevrimdışı imzalar, uygulama imzalı PCZT'i içe aktarır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## İmzalayıcılar için Ironwood ile neler değişti?

Ironwood (NU6.3), 28 Temmuz 2026'da 3.428.143 numaralı blokta etkinleştirildi. Orchard protokolünden oluşturulan yeni bir korumalı havuzdur; kendine ait bir kriptografik taahhüt ağacı, nullifier kümesi ve değer havuzu vardır. Orchard yalnızca harcama yapılabilen bir havuz hâline geldiğinden, yeni korumalı fonlar Ironwood'e gönderiliyor. Bunun nedenini öğrenmek için [Ironwood](/zcash-tech/ironwood) sayfasına bakın.

Donanım cüzdanları açısından bunun anlamı şudur:

- **Görüntüleme anahtarları çalışmaya devam eder.** [ZIP 326](https://zips.z.cash/zip-0326), bir alıcıyı ve gelen görüntüleme anahtarını tek bir havuz yerine Orchard protokolüne bağlar; böylece aynı anahtar hem Orchard hem de Ironwood note'larının şifresini çözer. Cüzdanların ve cihazların yine de yeni havuzu destekleyecek şekilde güncellenmesi gerekiyordu.
- **Yeni bir PCZT sürümü.** Özgün sayfaya göre Ironwood, ayrı bir Ironwood paketi, 6. sürüm işlemler ve yeni bir sighash içeren PCZT v2'yi ekledi. Bu sighash'te Orchard ve Ironwood anchor'ları hariç tutulur; bu nedenle cihaz, eşlikçi cüzdanın onayladığını söylediği şeye güvenmek yerine sighash'i kendisi yeniden hesaplamalıdır. Yalıtım modeli değişmez: Cihaz yine yalnızca harcama yetkilendirme imzasını geri gönderir.
- **Geçiş için çok sayıda imza gerekir.** Havuzlar arasında taşınan tutar herkese açıktır; bu nedenle cüzdanlar geçişi zamana yayılan birden fazla işleme bölebilir. Donanım cüzdanlarında toplu PCZT imzalamanın önemli olmasının nedeni budur. Keystone'ın kılavuzunda, bakiyeyi standart tutarlara bölen ve yayınları zamana yayan Zodl “Gizlilikle Geçiş Yap” seçeneği açıklanıyor; ayrıca tüm bakiyenin tek bir işlemde geçirilmesinin tutarın tamamını açığa çıkardığı belirtiliyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Donanım cüzdanı desteğinin Sapling'ten Orchard'e, oradan da Ironwood'e geçişi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Sık sorulan sorular

<FaqItem q="Eşlikçi cüzdan fonlarımı harcayabilir mi?">

Hayır. Etkinliği görebilen ancak harcama yetkilendirme imzası oluşturamayan bir görüntüleme anahtarını tutar. Bunu yalnızca donanım cüzdanı yapabilir.

</FaqItem>

<FaqItem q="Eşlikçi cüzdan bakiyemi ve işlemlerimi görebilir mi?">

Evet. UFVK, kapsadığı havuzlardaki giden ödemeler dâhil tüm korumalı etkinliği açığa çıkarır. Çevrimdışı imzalama fonlarınızı korur, ancak eşlikçi uygulamadan gizliliğinizi korumaz.

</FaqItem>

<FaqItem q="Bilgisayarımda kötü amaçlı yazılım varsa ne olur?">

Saldırgan ne yaptığınızı izleyebilir veya imzalanmamış bir işlemi değiştirebilir. Koruma, cihazın ekranıdır: Tutarı ve alıcıyı orada kontrol edin; çünkü cihaz işlemi kendi başına doğrulayıp imzalar.

</FaqItem>

<FaqItem q="Donanım cüzdanı neden her şeyi yapamıyor?">

Korumalı kanıtlar, imzalama cihazının sahip olduğundan daha fazla bellek ve işlem gücü gerektirir. Kanıtlama gizli bir yetki gerektirmediğinden bunu eşlikçi cüzdan yapar; cihaz ise yalnızca imzalar.

</FaqItem>

<FaqItem q="Ledger uygulamasındaki değişiklik için bir şey yapmam gerekiyor mu?">

Eski Zondax “Zcash Shielded” uygulamasını kullandıysanız Ledger, uygulamayı 5 Kasım 2026'da sunmayı bırakacağını söyledi ve bu tarihten önce fonlarınızı taşımanızı önerdi. Ledger Wallet Desktop yalnızca Ironwood ZEC desteği sunuyor; bu nedenle Sapling veya Orchard fonlarınızı taşımadan önce Ledger'ın destek sayfalarını kontrol edin.

</FaqItem>

## Kaynaklar

- [Keystone: Zcash Ironwood geçiş kılavuzu](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Ledger Wallet Desktop'ta özel ZEC bakiyenizi nasıl kullanacağınız](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger ve Zcash için ileriye dönük bir yol (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: güncellenmiş cüzdanlar ve kütüphaneler (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito donanım cüzdanı hibe başvurusu (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## İlgili sayfalar

- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - görüntüleme anahtarının neler yapıp neler yapamayacağı
- [Ironwood](/zcash-tech/ironwood) - benimsenmesi donanım cüzdanı desteğini değiştiren havuz
- [Halo](/zcash-tech/halo) - Orchard ve Ironwood'in temelindeki kanıt sistemi
- [Zcash Cüzdan Eşzamanlama](/zcash-tech/zcash-wallet-syncing) - eşlikçi cüzdanın note'larınızı nasıl bulduğu
