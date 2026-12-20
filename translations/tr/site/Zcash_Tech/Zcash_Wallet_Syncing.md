<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Cüzdan Senkronizasyonu

> Senkronizasyon, bir cüzdanın kendi korumalı fonlarını bulma yöntemidir. Yavaştır; çünkü Zcash aramayı bir sunucuya yaptıramaz, bu yüzden her cüzdan işin bir kısmını kendisi yapmak zorundadır.

## Kısaca

- Bir sunucu, korumalı bakiyeyi Bitcoin'de olduğu gibi sorgulayamaz; çünkü korumalı işlemler ayrıntılarını gizler.
- Hafif cüzdanlar, lightwalletd gibi bir sunucudan küçük ve kompakt bloklar indirir, ardından ilgili verileri anahtarlarıyla yerel olarak çözer.
- Bu blokları çözmek ve işlemek zaman alır; bu nedenle cüzdanlar daha erken harcama yapabilmeniz için daha hızlı yöntemler kullanır.
- Bu yöntemlerin çoğu hız karşılığında daha fazla bellek veya işlem gücü kullanır.

## Senkronizasyon neden zor?

Zcash, işlem ayrıntılarını dışarıdan gizlemek için sıfır bilgi kanıtları kullanır. Zinciri kilitli kutularla dolu dev bir posta odası gibi düşünün. Şeffaf bir coin söz konusu olduğunda görevli etiketleri okuyup hangi kutuların size ait olduğunu söyleyebilir. Zcash söz konusu olduğunda etiketler gizlidir; bu nedenle cüzdanınız anahtarlarını alıp kutuları sessizce kendisi denemek zorundadır.

Hafif bir cüzdan blokzincirin tamamını saklamaz. Bir sunucuya güvenir, ancak sunucu işlem ayrıntılarını göremez ve bu yüzden “”Bakiyem ne kadar?”” sorusunu yanıtlayamaz. Zcash bu işi bölerek çözer:

1. **Kompakt bloklar.** lightwalletd gibi bir sunucu, tam bir düğümden veri alır ve cüzdanın işlemlerini belirlemesi için gerekenleri tutar. Bu kompakt bloklar tam bloklardan çok daha küçüktür.
2. **Yerel çözme.** Cüzdan kompakt blokları indirir ve her korumalı çıktıyı kendi anahtarlarıyla çözmeyi dener. Çözülenler, cüzdanın ödemeleridir. Buna deneme yoluyla çözme denir.
3. **Yerel kayıt tutma.** Bir note harcamak için cüzdan ayrıca bir tanık tutar; bu, note'un taahhüt ağacında bulunduğunu gösteren bir kanıttır. Tanıkları güncel tutmak da senkronizasyon işinin bir parçasıdır.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Bir Merkle ağacı: Sekiz işlem tek tek, ardından ikili gruplar hâlinde tek bir kök özet oluşana kadar hash'lenir" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Kompakt blokların işlenmesi bile zaman alır; özellikle bloklar çok sayıda işlem içerdiğinde. Aşağıdaki her yöntem bu bekleme süresini kısaltmanın farklı bir yoludur. Sunucu tarafı için [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) sayfasına bakın.

## Yöntemlere genel bakış

| Yöntem | Temel fikir | Nerede kullanılıyor | Durum |
|---|---|---|---|
| Doğrusal olmayan tarama ve senkronizasyondan önce harcama | Harcanabilir note'ların bulunma olasılığının en yüksek olduğu aralıkları önce taramak | Zcash Android SDK (kararsız özellik), Zingo'ün [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync yayımlandı; SDK özelliği README dosyasına göre hâlâ geliştiriliyordu |
| Slipstream | Paralel blok indirme, seyrek bir kriptografik taahhüt ağacı ve yazma sonrası kalıcılaştırma | Zodl'ün arkasındaki şirket olan Znewco tarafından yayımlandı (AGPL-3.0) | Yayımlandı; kıyaslama sonuçları öz bildirim |
| Warp Sync | Deneme yoluyla çözmeyi yeniden uygulamak, daha düşük maliyetli tanık güncellemeleri ve sunucu tarafı spam filtresi | Ywallet ve Zkool (“Warp Sync 2”) | Ywallet artık bakımlı değil; Zkool iddialarını kendisi ortaya koyuyor |
| Blaze Sync | En yeni bloktan geriye doğru taramak ve senkronizasyon aşamalarını paralel çalıştırmak | Zecwallet | Tarihsel: Bakım sorumlusu 2022'de projeden çekildi |
| DAGSync | Bilinen note'lardan harcanmamış güncel note'lara doğru harcama zincirini izlemek | Jack Grigg (str4d) tarafından Temmuz 2022'de önerildi | Öneri; kullanıma sunulduğu doğrulanmadı |
| Gizliliği koruyan veri alma | Ne istediğinizi gizlerken yalnızca kendi verinizi almak | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Araştırma |

## Senkronizasyondan önce harcama ve doğrusal olmayan tarama

Senkronizasyondan önce harcama, tam senkronizasyonu beklemeden cüzdanı açtıktan kısa süre sonra fonlarınızı harcamanızı sağlar. Bu, blokların doğrusal olmayan bir sırayla taranmasıyla çalışır. Cüzdan, zinciri en eskiden en yeniye işlemek yerine birkaç aralığı tarar ve genellikle eski bloklar indirilmeye devam ederken yeni işlemleri arar. Yeni ve harcanmamış bir note bulursa bu note hemen harcanabilir hâle gelir. Bunun bedeli biraz daha fazla bellek ve işlem gücüdür.

Zcash Android SDK README dosyası, kararsız özellikleri arasında “”Senkronizasyondan Önce Harcama”” algoritmasını listeler. Kompakt blok işleyicisinin lightwalletd sunucusundan gelen blokları doğrusal olmayan sırada işlediğini ve özelliğin hâlâ geliştirilmekte olduğunu belirtir. Aynı README'de, 4.0.0 sürümünün SDK'nın son sürümü olduğunu belirten bir destek sonu bildirimi de bulunur; bu nedenle cüzdanınızın hangi SDK'yı kullandığını kontrol edin.

Zingo'ün [Pepper Sync](/zcash-tech/pepper-sync) uygulaması yayımlanmış bir örneğidir. Bu crate, blok aralıklarına öncelik verir ve en yüksek öncelikli aralığı önce tarar; ayrıca tarama duraklatılıp sürdürülebilir.

## Slipstream

Slipstream, Zcash hafif cüzdanları için Rust ile yazılmış ve Znewco, Inc. (Zcash Open Development Lab) tarafından GitHub üzerindeki zodl-inc organizasyonu altında bakımı yapılan açık kaynaklı bir senkronizasyon motorudur. Kriptografiyi ve cüzdan mantığını değiştirilmemiş librustzcash crate'lerine bırakır ve orkestrasyonu üstlenir: paralel blok indirme, seyrek bir kriptografik taahhüt ağacı, yazma sonrası kalıcılaştırma, zincirin ucunu izleme ve Tor aktarım ilkesi. README dosyası, başvuru yoluyla aynı cüzdan veritabanını ürettiğini belirtir.

README, 4 cihazda tek bir cüzdanla yapılan kıyaslama sonuçlarını içerir. M4 çipli bir MacBook Pro'da senkronizasyonun yaklaşık 20 saniye sürdüğünü, başvuru SDK'sının ise 22 dakika 30 saniye sürdüğünü bildirir. 2016 model bir iPad'de süre 4 dakika 43 saniyeye karşı 1 saat olarak verilmiştir. Bunlar bağımsız testler değil, projenin kendi ölçümleridir ve cüzdana ve cihaza bağlıdır. Proje AGPL-3.0-only lisansıyla sunulur; ticari lisanslar da mevcuttur.

Ayrıca, 25 Haziran 2026 tarihli bir ZecHub bülteninde, Zodl 3.6.0'ın yeni cüzdanları mevcut zincir ucundan senkronize ettiği ve gereksiz taramaları atladığı bildirildi.

## Warp Sync

Warp, Ywallet geliştiricisi Hanh tarafından geliştirilen bir senkronizasyon motorudur. Zcash Topluluk Forumu'nda 6 Eylül 2024'te erken erişim duyurusu yapılmış ve Ywallet içindeki motorun yerini alması planlanmıştır. Bu gönderilere göre Warp, deneme yoluyla çözmeyi yeniden uyguladı, yalnızca tanıkları güncellemek için spam note taahhütlerinin gönderilmesini ve hash'lenmesini durdurdu, 32'den fazla çıktı içeren işlemleri atan sunucu tarafı bir spam filtresi kullandı. Ayrıca yoğun blok aralıklarını daha küçük bölümlere ayırdı.

Geliştiricinin kendi testinde, yerel sunucuyla bir cüzdanı Sapling etkinleştirmesinden itibaren yaklaşık 5 dakikada senkronize etti; spam filtresi olmadan bu süre 1 saat 26 dakikaydı. Bir forum kullanıcısı, uzak sunucuyla Intel i7'de yaklaşık 8 dakika sürdüğünü bildirdi. Aynı testte filtre 7 işlemi yanlışlıkla attı; bu da filtrelemenin getirdiği ödünleşimi gösteriyor. Bu rakamlar geliştiriciyle bir kullanıcının bildirimleridir, bağımsız kıyaslama sonucu değildir. [forum başlığı](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) ve [Warp Sync](https://ywallet.app/warp/) sayfalarına bakın.

> Ywallet artık bakımlı değildir ve Ironwood için güncellenmeyecektir; bu nedenle bugün yüklemeniz gereken bir cüzdan değildir. Yerine geçen ürün Zkool'tür. Kendini Ywallet'ün devamı olarak tanımlar ve “”Warp Sync 2”” ile senkronize olduğunu belirtir. Bu hız iddiası geliştiricilerin kendi iddiasıdır.

## Blaze Sync

Zecwallet ekibi tarafından geliştirilen Blaze Sync, blokzinciri en yeni bloktan başlayarak geriye doğru tarıyordu. Böylece cüzdan, alınan note'lardan önce harcanan note'ları bulabiliyor ve tam senkronizasyonu beklemeden harcanmamış note'ları kullanılabilir hâle getirebiliyordu. Ayrıca senkronizasyon aşamalarını (blokları indirme, deneme yoluyla çözme ve tanıkları güncelleme) birbirinden ayırıp paralel çalıştırıyordu; bu da hız karşılığında daha fazla bellek ve CPU kullanıyordu. Bu artık tarihsel bir bilgidir: Mayıs 2022'de Zecwallet'in bakım sorumlusu projeden çekildiğini duyurdu ve yeni bir ekip çıkmazsa cüzdanın sonraki 6 ay içinde kullanımdan kaldırılacağını söyledi ([forum başlığı](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Haziran 2022'de zingolabs organizasyonu altında bir topluluk çatallanması ortaya çıktı.

## DAGSync

DAGSync, Jack Grigg (str4d) tarafından 20 Temmuz 2022'de önerilen bir cüzdan senkronizasyon algoritmasıdır. Cüzdanın işlemleri yönlü çevrimsiz bir grafik (DAG) oluşturur: Fonlar kaynak işlemlerden harcamalara, oradan da harcanmamış note'lara akar. DAGSync, zinciri doğrusal olarak taramak yerine bilinen note'lardan cüzdanın güncel harcanmamış note'larına doğru harcama zincirini hedefli çözümeyle izler. Amaç, bakiyenin harcanabilir alt sınırını daha erken sunmak ve tam bakiyeyi daha sonra kesinleştirmektir. Yazı yayımlandığında ECC çekirdek ekibinin bunu Zcash Rust crate'lerinde uygulamakta olduğu belirtilmişti. Yazı, özelliğin kullanıma sunulup sunulmadığını söylemiyor; bu sayfa da bunu doğrulayamadı. [özgün yazıya](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/) bakın.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Okların yalnızca ileri yönü gösterdiği ve bir düğüme geri dönmediği, a'dan e'ye kadar 5 düğümlü yönlü çevrimsiz bir grafik" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 saniyelik bloklar senkronizasyonu yavaşlatır mı?

NU7 hedef blok süresini 75 saniyeden 25 saniyeye düşürdü; bu nedenle cüzdanlar 3 kat daha fazla blok görür. 25 saniyelik öneri için yayımlanan bir topluluk kıyaslaması, Zodl'ün Swift SDK'sında (v0.18.1-beta) bir iPhone 17 simülatöründe, gerçek ana ağ işlemlerinin kullanıldığı sahte bir lightwalletd ile tarama süresini ölçtü. Orchard eylemlerinin sayısı aynı kaldığında blok sayısının 3 katına çıkması tarama süresine yaklaşık 18 milisaniye (yaklaşık %2) ekledi. Yazar, tarama maliyetinin blok sayısından çok eylem sayısıyla ilişkili olduğu sonucuna vardı. Yazar öneriyi birlikte yazmış, gerçek donanımda değil simülatörde test yapmış ve indirme süresini ölçmemiştir; bu nedenle sonucu sınırlı olarak değerlendirin ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Daha hızlı taramanın ötesinde

Daha hızlı taramada bile cüzdan çok miktarda veriyi işler. İki çalışma alanı bu ihtiyacı ortadan kaldırmaya çalışıyor.

- **Gizliliği koruyan veri alma.** Zcash Foundation, cüzdan kullanıcılarını etkileyen yakın tarihli performans sorunlarını çözüp çözemeyeceğini görmek için [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) üzerine çalıştı. [Özel bilgi erişimi](/zcash-tech/private-information-retrieval), sunucu hangi öğeyi istediğinizi öğrenmeden cüzdanın bir öğeyi almasını sağlar.
- **Ödeme ayrıntılarını zincir dışına taşıma.** [Proje Tachyon](/zcash-tech/project-tachyon), ödeme sırlarını iletmek için blokzincirin kullanımını bırakmayı öneriyor; böylece cüzdanların deneme yoluyla çözme yapması hiç gerekmeyecek. Henüz kullanıma sunulmadı.

Zcash Security'nin [ölçeklenebilir özel mesajlaşma](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) hakkındaki yazısı da aynı sorunu ele alıyor. Bazı cüzdanlar, bir adrese ait olanlar dışındaki tüm memo verilerini de indirir; bu, gizliliği artırırken ek kaynak kullanımı gerektirir.

## Sık yapılan hatalar

- **Sunucunun bakiyenizi bildiğini varsaymak.** Sunucu yalnızca kompakt blokları iletir. Cüzdanınız bunları kendi anahtarlarıyla yerel olarak çözer ve yorumlar.
- **Senkronizasyonu çok erken durdurmak.** Bazı yöntemler senkronizasyon tamamlanmadan yeni harcanabilir fonları kullanılabilir kılar; ancak eski geçmiş ve note'lar hâlâ işleniyor olabilir.
- **Zcash senkronizasyonunu şeffaf Zincir senkronizasyonuyla karşılaştırmak.** Daha yavaş olması, gizliliği korumanın bedeli olabilir. Cüzdan, herkese açık bir coin sunucusunun hesabınızı açıkça okuyarak yapacağı işi üstlenir.

## Sık sorulan sorular

<FaqItem q="Cüzdanımın senkronizasyonu neden bu kadar uzun sürüyor?">

Cüzdan, korumalı çıktıları kendisi çözmeyi denemek zorundadır ve gereken çaba, aldığınız ödeme sayısına değil zincirin boyutuna bağlıdır. Bir süredir kapalı olan cüzdanın tamamlaması gereken daha çok işlem vardır.

</FaqItem>

<FaqItem q="Senkronizasyon sırasında sunucu bakiyemi öğrenir mi?">

Hayır. Sunucu kompakt blokları gönderir ve hangi çıktıların sizin için çözüldüğünü görmez. Hafif cüzdan sunucusunun görebildiği diğer bilgiler [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) sayfasında ele alınır.

</FaqItem>

<FaqItem q="Senkronizasyon bitmeden harcama yapabilir miyim?">

Doğrusal olmayan tarama yapan cüzdanlarda, evet; cüzdanın zaten bulduğu note'ları harcayabilirsiniz. Eski geçmiş hâlâ yükleniyor olabilir.

</FaqItem>

<FaqItem q="Senkronizasyon hızlanacak mı?">

Birkaç ekip bu konu üzerinde çalışıyor ve bazıları kıyaslama sonuçlarını yayımlıyor; ancak bu rakamlar projelerin kendi ölçümleridir. Gizliliği koruyan veri alma ve Tachyon gibi taramayı tamamen önleyen yaklaşımlar araştırma veya öneri aşamasındadır ve henüz kullanıma sunulmamıştır.

</FaqItem>

## İlgili sayfalar

- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - hafif cüzdanların dayandığı lightwalletd altyapısı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - cüzdanların kendi note'larını tespit edip çözmek için kullandığı anahtarlar
- [Pepper Sync](/zcash-tech/pepper-sync) - Zingo'ün doğrusal olmayan tarama kullanan senkronizasyon motoru
- [Özel Bilgi Erişimi](/zcash-tech/private-information-retrieval) - ne istediğinizi açıklamadan veri alma
- [Proje Tachyon](/zcash-tech/project-tachyon) - deneme yoluyla çözmeyi kaldırmaya yönelik bir öneri
- [FROST](/zcash-tech/frost) - korumalı ZEC için dağıtık imza yetkisi

## Kaynaklar

- [Slipstream, GitHub](https://github.com/zodl-inc/slipstream) hakkında
- [DAGSync: Graf farkındalığına sahip Zcash cüzdanları](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Ölçeklenebilir özel para, ölçeklenebilir özel mesajlaşma gerektirir](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
