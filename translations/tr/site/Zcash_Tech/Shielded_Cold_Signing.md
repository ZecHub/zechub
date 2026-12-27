# Korumalı Çevrimdışı İmzalama

> **Temel fikir:** Eşlikçi cüzdan, korumalı bir işlemi oluşturmak ve izlemek için ihtiyaç duyduğu bilgileri görür. Harcama onayı verme yetkisi yalnızca donanım cüzdanındadır. Korumalı çevrimdışı imzalamanın özü bu ayrımdır.

## Kısaca

- Çevrimdışı imzalama, harcama anahtarını donanım cüzdanında tutar ve diğer tüm işlemleri çevrimiçi eşlikçi cüzdana bırakır.
- Eşlikçi, görüntüleme anahtarını (UFVK) tutar. Korumalı etkinliğinizi görebilir ve işlemler hazırlayabilir, ancak harcamayı imzalayamaz.
- İşlemler iki taraf arasında PCZT (Kısmen Oluşturulmuş Zcash İşlem) olarak aktarılır. Cihaz bunu denetler, imzalar ve geri gönderir.
- Bugün korumalı çevrimdışı imzalama Ledger, Keystone ve Hito ile çalışıyor; üçü de Ironwood'e uyarlanıyor.

## Cihaza göre durum

| Cihaz | Eşlikçi | Eşlikçiye bağlantı | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; eski Zondax uygulaması kullanımdan kaldırılıyor | USB veya Bluetooth | Yalnızca Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR kodları (ağ bağlantısız) | Firmware 3.0.2 veya üzeri |
| Hito | Hito'in kendi Android cüzdanı | QR kodları ve Bluetooth | Geliştirme aşamasında |

## İş neden bölünüyor?

Korumalı bir işlem, şeffaf bir işlemden daha karmaşıktır. İşlemde note'lar, nullifier'lar, sıfır bilgi kanıtları ve imzalar bulunur. Donanım cüzdanının belleği ve işlem gücü sınırlıdır; bu nedenle bütün işleri onun yapması uygun değildir. Çevrimdışı imzalama, işleri güven gereksinimlerine göre böler:

| Adım | Ne yapar? | Nerede çalışır? |
|---|---|---|
| Oluşturma | Harcanacak note'ları seçer, girdileri, çıktıları ve ücretleri belirler, nullifier'ları türetir | Eşlikçi cüzdan |
| Kanıtlama | Sıfır bilgi kanıtını oluşturur (Halo 2, Orchard ve Ironwood için; Sapling için Groth16) | Eşlikçi cüzdan |
| İmzalama | Harcamaya izin veren imzayı üretir | Donanım cüzdanı |

Kanıtlama ve imzalama farklı işlerdir. Kanıt, işlemin protokol kurallarına uyduğunu gösterir. İmza, sahibinin bu belirli aktarıma onay verdiğini gösterir. Kanıtlama hesaplama açısından maliyetlidir ve gizli bir yetki gerektirmez. İmzalama ucuzdur ve harcama anahtarı gerektirir; bu yüzden cihazda yapılmalıdır.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Anahtarlar: Eşlikçi neleri alabilir, neleri alamaz?

Her korumalı havuz, anahtarlarını tek bir kökten bir ağaç şeklinde türetir. Harcama yetkisi ve görüntüleme olanağı iki ayrı daldır; türetme yalnızca tek yönde ilerler: Görüntüleme anahtarı yeniden harcama anahtarına dönüştürülemez.

- **Harcama anahtarı.** Harcamalara izin verir. Çevrimdışı imzalamada donanım cüzdanının içinde kalır ve hiçbir zaman dışa aktarılmaz.
- **Tam görüntüleme anahtarı (FVK), Birleşik Full Viewing Key (UFVK) olarak paylaşılır.** Harcama anahtarından türetilir. Yazılımın cüzdanın korumalı etkinliğini (giden ödemeler dahil) algılamasını ve şifresini çözmesini, ayrıca bakiyeleri hesaplamasını sağlar. Harcamaya izin vermez.
- **Çeşitlendirilmiş adresler.** Çok sayıda ilişkilendirilemez adres tek bir görüntüleme anahtarını paylaşır; bu nedenle daha fazla adres üretmek tarama işini artırmaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling ve Orchard anahtar türetimi: harcama anahtarı, harcamaya izin veren bir anahtara ve tam görüntüleme anahtarına dallanır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash, protokol düzeyinde bu iki anahtar türünü zaten ayırır; bu nedenle donanım cüzdanı üreticileri kendi çözümlerini icat etmek yerine mevcut yapı üzerine kurulum yapar.

> **Gizlilik uyarısı.** UFVK'yi tutan bir eşlikçi cüzdan paranızı çalamaz, ancak tüm korumalı etkinliğinizi görebilir. Bu, yalnızca “kamuya açık bilgileri” görmek değildir; görüntüleme yetkisine sahip olmaktır. Yalnızca güvendiğiniz eşlikçi yazılımlarını yükleyin.

## Anahtarların yalıtılması

Anahtarların yalıtılması, harcamaya izin verebilen anahtarların donanım cüzdanından asla çıkmaması demektir. Eşlikçi cüzdanı çalıştıran bilgisayar veya telefon ele geçirilirse saldırgan yaptıklarınızı izleyebilir ya da imzalanmamış bir işlemi imzalanmadan önce değiştirebilir; ancak harcama anahtarını cihazdan çıkaramaz. Bu nedenle cihaz, eşlikçinin gönderdiği her şeyi imzalamak yerine imzalamak üzere olduğu işlemi size göstermeli ve kendisi doğrulamalıdır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Anahtarların yalıtılması: eşlikçi cüzdan işlemi hazırlar ve yalnızca donanım cüzdanı imzalayabilir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: aktarım biçimi

PCZT, Kısmen Oluşturulmuş Zcash İşlem anlamına gelir. İşlemi oluşturan katılımcılar arasında taşıyan standart bir kapsayıcıdır. Böylece güçlü bir bilgisayar işlemi oluşturup kanıtlarken, kısıtlı bir cihaz yalnızca denetleyip imzalayabilir.

| # | Rol | Ne yapar? |
|---|---|---|
| 1 | Oluşturucu | İşlem sürümü, konsensüs dalı kimliği ve havuz işaretleri gibi genel verilerle PCZT'i başlatır |
| 2 | Kurucu | Şeffaf, Sapling, Orchard veya Ironwood havuzlarına yönelik girdileri ve çıktıları ekler |
| 3 | G/Ç Sonlandırıcısı | Girdilerin ve çıktıların tamamlandığını bildirir, bağlayıcı imza verilerini hesaplar ve gerektiğinde sahte harcamaları imzalar |
| 4 | Güncelleyici | Görüntüleme anahtarları, sabitleyiciler ve Merkle tanıkları gibi sonraki roller için bağlam ekler |
| 5 | Kanıtlayıcı ve İmzacı | Kanıtı ve imzaları üretir. Güncel PCZT sürümlerinde bu iki rol birbirinden bağımsızdır ve sırayla veya paralel olarak çalışabilir |
| 6 | Birleştirici | Farklı cihazlar aynı işlem üzerinde çalıştığında PCZT'leri birleştirir |
| 7 | Harcama Sonlandırıcısı ve Çıkarıcı | Gerekli her şeyin bulunduğunu denetler, ara verileri çıkarır ve ağa yayınlanmaya hazır nihai işlemi üretir |

Bir imzacı gelişigüzel bir veri yığınını kabul edip imzalayamaz. İmzaladığı şeyin onaylamayı amaçladığınız işlemle eşleştiğini, örneğin tutarları ve alıcı adreslerini doğrulamak için yeterli veriye ihtiyaç duyar; bunu da bellek ve firmware boyutu üzerindeki katı sınırlara uyarak yapmalıdır. Kanıtlamayı devretmek, kanıtlayıcının note değerlerini, alıcıları ve kriptografik taahhütleri görmesi demektir; ancak harcama yetkisi hiçbir zaman ona geçmez.

Aynı kısıta farklı yönlerden yaklaşan iki teklif var: Açık kaynaklı donanım cüzdanları için sabit zamanlı bir kanıtlama hattına yönelik bir araştırma hibesi ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) ve önerilen [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381); bu, bir PCZT'i ağ bağlantısız bir ortamdan geçiren açık kaynaklı bir imzalayıcıdır. İkisi de teklif aşamasındadır, yayımlanmış ürün değildir.

Haziran 2026'da sunulan ortak bir PCZT birlikte çalışabilirlik test paketi teklifi Zcash Community Grants tarafından finanse edilmedi. Bu nedenle bugün uygulamalar arasında ortak bir test paketi bulunmuyor ([forum tartışması](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger cihazlarında anahtar materyalini ana sistemden yalıtılmış tutan bir Güvenli Öğe bulunur. Ledger cihazı her para birimi için ayrı bir uygulama gerektirir ve Zcash'in bugüne kadar iki uygulaması oldu.

**Eski uygulama: Zondax “Zcash Shielded”.** Üçüncü taraf bir geliştirici olan Zondax tarafından oluşturuldu ve Zkool gibi eşlikçi cüzdanlarla kullanıldı. Ledger, uygulamayı 5 Kasım 2026'da sunmayı bırakacağını duyurdu ve kullanıcılara bu tarihten önce fonlarını taşımalarını söyledi. Güncel durum için Ledger'ın destek sayfalarını kontrol edin.

**Yerel destek: Ledger Wallet Desktop.** Eylül 2026'dan beri Ledger Wallet Desktop, korumalı Zcash işlemlerini doğrudan destekliyor ve her aktarım Ledger cihazında onaylanıyor. Yalnızca Ironwood içinde tutulan ZEC'i kapsıyor. Orchard veya Sapling fonlarını göstermez ya da yönetmez. Özgün sayfaya göre Ledger Wallet Desktop 4.21 veya üzeri ile Zcash cihaz uygulaması 3.9.4 veya üzeri gerekiyor. Özelden özele aktarımları, korumalı havuza geçişi, korumalı havuzdan çıkışı ve memo'ları destekliyor. Korumalı ZEC henüz Ledger mobil uygulamasında bulunmuyor.

**Cihazdan çıkanlar.** Ledger Zcash uygulaması, UFVK veya Orchard FVK biçiminde bir görüntüleme anahtarını dışa aktarabilir. Harcama anahtarını geri döndüren bir işlevi yoktur. Bilgisayar, eşzamanlama yapmak ve bakiyeyi izlemek için UFVK'yi saklar. Cihaz harcama yetkisi imzasını üretir ve ana sistem yalnızca bu imzayı alır. Kanıtlamayı, bağlayıcı imzayı ve nihai birleştirmeyi ana sistem yapar.

**Hesap uyumluluğu.** Eski uygulama, korumalı hesaplar için farklı bir türetme şeması kullanıyordu; bu nedenle onun Sapling hesapları yeni uygulamada doğrudan yeniden oluşturulamaz. Bu yüzden eski uygulamanın kullanımdan kaldırılması, onu kullanmış olanlar için önemlidir.

**Zkool.** Zkool, güncelleme almayı durduran Ywallet'in halefidir ve Ledger cihazlarıyla iletişim kurmak için Zondax uygulamasına bağlıydı. Erişebildiğim kaynaklarda, eski uygulama kaldırıldıktan sonra Zkool'in Ledger cihazlarına nasıl bağlanacağı açıklanmıyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone ve Hito: eşlikçinin aldığı ve cihazda kalanlar" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone, ağ bağlantısız çalışan bir donanım cüzdanıdır: imzalama sırasında eşlikçiyle yalnızca QR kodları üzerinden veri alışverişi yapar; kablo veya kablosuz bağlantı kullanmaz.

Keystone'ı Zodl (eski adıyla Zashi) gibi bir eşlikçi cüzdana bağladığınızda UFVK, Keystone'ten uygulamaya aktarılır. Uygulama bunu gelen korumalı işlemleri bulmak, bakiyeleri hesaplamak ve korumalı etkinliği okumak için kullanır. Tohum ve harcama anahtarları Keystone içinde kalır; cihazdan çıkan hiçbir şey fonları taşımaya yetmez. Bu nedenle bu eşleştirme korumalı soğuk saklama sayılır.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone, görüntüleme anahtarını eşlikçi uygulamaya QR kodu olarak gönderir" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Harcama yapmak için eşlikçi işlemi oluşturur ve imzalanmamış bir QR kodu gösterir. Keystone kodu tarar ve ayrıştırır, ayrıntıları doğrulamanız için ekranında gösterir, imzalar ve imzalı sonucu uygulamanın ağa yayınlaması için QR kodu olarak geri gönderir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone harcama akışı: imzalanmamış QR kodu cihaza gider, imzalı QR kodu uygulamaya döner" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwood için Keystone'in geçiş kılavuzu, Keystone 3 Pro üzerinde 3.0.2 veya üzeri firmware gerektiriyor; bu, Cypherpunk firmware'idir. Buna geçtikten sonra Multi-Coin veya Bitcoin-Only firmware'e geri dönemezsiniz. Firmware 3.0.2, Zcash için toplu PCZT imzalama özelliği ekler. Kılavuz, eşlikçi olarak Zodl 3.9.0 veya üzerini, Vizor 0.0.39 veya üzerini ve Noir'i listeliyor; ayrıca Orchard fonlarının süresinin dolmadığını ve geçiş için bir son tarih olmadığını belirtiyor. Keystone'ın [Ironwood geçiş kılavuzuna](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) bakın.

## Hito

Hito benzer bir model izler, ancak kendi Android cüzdanıyla birlikte sunulur. Donanım hesabını ayarlarken uygulama UFVK'yi, Birleşik Adresi, ZIP-32 tohum parmak izini ve ağı alır. Tohum parmak izi yalnızca hangi hesabın hangisi olduğunu belirler ve harcama yetkisi vermez. Uygulama tohumu veya harcama anahtarlarını asla almaz.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito kurulumu: Android uygulaması görüntüleme anahtarını, adresi, tohum parmak izini ve ağı alır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hito'in yayımladığı geliştirme kilometre taşlarına göre imzalanmamış PCZT'i oluşturma, dışa aktarma, çevrimdışı imzalama ve imzalı PCZT'i geri içe aktarma iş akışı çalışır durumda. Buna Bluetooth aktarımı ve imzalı PCZT'in BBQr QR dışa aktarımı da dahildir. Bu sayfa son incelendiğinde kararlı firmware ve daha geniş kapsamlı bir sürüm hâlâ geliştirme aşamasındaydı.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito imzalama akışı: uygulama PCZT'i oluşturur, Hito çevrimdışı imzalar ve uygulama imzalı PCZT'i içe aktarır" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood imzacıları nasıl etkiledi?

Ironwood (NU6.3), 28 Temmuz 2026'da 3.428.143 numaralı blokta etkinleşti. Orchard protokolünden oluşturulmuş, kendi kriptografik taahhüt ağacına, nullifier kümesine ve değer havuzuna sahip yeni bir korumalı havuzdur. Orchard yalnızca harcamaya açık hâle geldi; bu nedenle yeni korumalı fonlar Ironwood'e gider. Bunun nedenini [Ironwood](/zcash-tech/ironwood) bölümünde görün.

Donanım cüzdanları açısından bunun anlamı şudur:

- **Görüntüleme anahtarları çalışmaya devam eder.** [ZIP 326](https://zips.z.cash/zip-0326), bir alıcıyı ve gelen görüntüleme anahtarını tek bir havuz yerine Orchard protokolüne bağlar; böylece aynı anahtar hem Orchard hem de Ironwood note'larının şifresini çözer. Cüzdanların ve cihazların yeni havuzu destekleyecek şekilde güncellenmesi yine de gerekiyordu.
- **Yeni bir PCZT sürümü.** Özgün sayfaya göre Ironwood, ayrı bir Ironwood paketiyle PCZT v2'yi, 6. sürüm işlemleri ve yeni bir sighash'i ekledi. Bu sighash'te Orchard ve Ironwood sabitleyicileri kapsam dışı bırakılır. Bu nedenle cihaz, eşlikçinin onayladığını söylediği bilgiye güvenmek yerine sighash'i kendisi yeniden hesaplamalıdır. Yalıtım modeli değişmez: cihaz yalnızca harcama yetkisi imzasını geri döndürür.
- **Geçiş için çok sayıda imza gerekir.** Havuzlar arasında aktarılan tutar kamuya açıktır; bu nedenle cüzdanlar geçişi zamana yayılan birkaç işleme bölebilir. Donanım cüzdanları için toplu PCZT imzalama bu yüzden önemlidir. Keystone'ın kılavuzu, bakiyeyi standart tutarlara bölen ve yayınları zamana yayan Zodl'ın “Gizlilikle Geçiş” seçeneğini açıklıyor; ayrıca tüm bakiyeyi tek işlemde geçirmenin toplam tutarı açığa çıkaracağını belirtiyor.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Donanım cüzdanı desteğinin Sapling'den Orchard'e ve ardından Ironwood'e geçişi" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Sık sorulan sorular

<FaqItem q="Eşlikçi cüzdan fonlarımı harcayabilir mi?">

Hayır. Etkinliği görebilen ancak harcama yetkisi imzası oluşturamayan bir görüntüleme anahtarı tutar. Bunu yalnızca donanım cüzdanı yapabilir.

</FaqItem>

<FaqItem q="Eşlikçi cüzdan bakiyemi ve işlemlerimi görebilir mi?">

Evet. UFVK, kapsadığı havuzlardaki tüm korumalı etkinliği, giden ödemeler dahil, açığa çıkarır. Çevrimdışı imzalama fonlarınızı korur; eşlikçi uygulamadan gizliliğinizi korumaz.

</FaqItem>

<FaqItem q="Bilgisayarıma kötü amaçlı yazılım bulaşırsa ne olur?">

Saldırgan yaptıklarınızı izleyebilir veya imzalanmamış bir işlemi değiştirebilir. Koruma cihazın ekranıdır: tutarı ve alıcıyı orada kontrol edin; çünkü cihaz işlemi kendi başına doğrular ve imzalar.

</FaqItem>

<FaqItem q="Donanım cüzdanı neden her şeyi yapamıyor?">

Korumalı kanıtlar, imzalama cihazının sahip olduğundan daha fazla bellek ve işlem gücü gerektirir. Kanıtlama gizli bir yetki gerektirmez; bu nedenle bunu eşlikçi yapar, cihaz ise yalnızca imzalar.

</FaqItem>

<FaqItem q="Ledger uygulamasındaki değişiklik için bir şey yapmam gerekiyor mu?">

Eski Zondax “Zcash Shielded” uygulamasını kullandıysanız Ledger, uygulamayı 5 Kasım 2026'da sunmayı bırakacağını söyledi ve fonların bu tarihten önce taşınmasını önerdi. Ledger Wallet Desktop yalnızca Ironwood ZEC'i destekliyor; bu nedenle Sapling veya Orchard fonlarını taşımadan önce Ledger'ın destek sayfalarını kontrol edin.

</FaqItem>

## Kaynaklar

- [Keystone: Zcash Ironwood geçiş kılavuzu](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Ledger Wallet Desktop'ta özel ZEC bakiyenizi kullanma](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger ve Zcash için ileriye dönük bir yol (forum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: güncellenmiş cüzdanlar ve kitaplıklar (forum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito donanım cüzdanı hibe başvurusu (forum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## İlgili sayfalar

- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - görüntüleme anahtarının neler yapıp yapamayacağı
- [Ironwood](/zcash-tech/ironwood) - benimsenmesi donanım cüzdanı desteğini değiştiren havuz
- [Halo](/zcash-tech/halo) - Orchard ve Ironwood'in arkasındaki kanıt sistemi
- [Zcash Cüzdan Eşzamanlama](/zcash-tech/zcash-wallet-syncing) - eşlikçi cüzdanın note'larınızı nasıl bulduğu
