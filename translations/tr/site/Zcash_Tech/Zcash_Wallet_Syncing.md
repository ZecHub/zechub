<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Cüzdan Eşitleme

> Eşitleme, bir cüzdanın kendi korumalı fonlarını bulma yöntemidir. Yavaştır; çünkü Zcash sunucunun aramayı yapmasına izin veremez. Bu nedenle her cüzdanın işin bir kısmını kendisinin yapması gerekir.

## Kısaca

- Korumalı işlemler ayrıntılarını gizlediği için bir sunucu, Bitcoin’deki gibi korumalı bakiyeyi sorgulayamaz.
- Hafif cüzdanlar, lightwalletd gibi bir sunucudan küçük kompakt bloklar indirir ve ilgili verilerin şifresini yerel olarak kendi anahtarlarıyla çözer.
- Bu blokların şifresini çözmek ve işlemek zaman alır; bu nedenle cüzdanlar daha erken harcama yapabilmeniz için daha hızlı yöntemler kullanır.
- Bu yöntemlerin çoğu hız karşılığında daha fazla bellek veya işlem gücü kullanır.

## Eşitleme neden zor?

Zcash, işlem ayrıntılarını dışarıdan gizlemek için sıfır bilgi kanıtları (zero-knowledge proofs) kullanır. Zinciri, kilitli kutularla dolu dev bir posta odası gibi düşünün. Şeffaf bir coin’de görevli etiketleri okuyup hangi kutuların size ait olduğunu söyleyebilir. Zcash’te etiketler gizlidir; bu nedenle cüzdanınız anahtarlarını alıp kutuları sessizce tek tek denemek zorundadır.

Hafif bir cüzdan, blokzincirin tamamını saklamaz. Bir sunucuya dayanır; ancak sunucu işlem ayrıntılarını göremez, dolayısıyla “Bakiyem ne kadar?” sorusunu yanıtlayamaz. Zcash bu işi şöyle bölümlere ayırır:

1. **Kompakt bloklar.** lightwalletd gibi bir sunucu, tam bir düğümden gelen verileri alır ve yalnızca cüzdanın kendi işlemlerini belirlemesi için gerekenleri tutar. Bu kompakt bloklar, tam bloklardan çok daha küçüktür.
2. **Yerel şifre çözme.** Cüzdan kompakt blokları indirir ve her korumalı çıktının şifresini kendi anahtarlarıyla çözmeyi dener. Şifresi çözülen çıktılar, cüzdanın ödemeleridir. Buna deneme yoluyla şifre çözme (trial decryption) denir.
3. **Yerel kayıt tutma.** Bir note’u harcayabilmek için cüzdan ayrıca bir tanık (witness), yani note’un kriptografik taahhüt ağacında bulunduğunu gösteren bir kanıt tutar. Tanıkları güncel tutmak da eşitleme işinin bir parçasıdır.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Kompakt blokların işlenmesi bile zaman alır; özellikle bloklarda çok sayıda işlem varsa. Aşağıdaki yöntemlerin her biri bekleme süresini azaltmanın farklı bir yoludur. Sunucu tarafı için [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfasına bakın.

## Yöntemlere genel bakış

| Yöntem | Temel fikir | Görüldüğü yer | Durum |
|---|---|---|---|
| Doğrusal olmayan tarama ve eşitleme tamamlanmadan harcama | Harcanabilir note’ları barındırma olasılığı en yüksek aralıkları önce taramak | Zcash Android SDK (kararsız özellik), Zingo’ın [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync yayımlandı; SDK özelliği README’sinde hâlâ geliştirme aşamasındaydı |
| Slipstream | Blokları paralel getirme, seyrek bir kriptografik taahhüt ağacı ve yazma sonrası kalıcılaştırma | Zodl’ın arkasındaki şirket Znewco tarafından yayımlandı (AGPL-3.0) | Yayımlandı; kıyaslama sonuçları geliştiricilerin kendi beyanıdır |
| Warp Sync | Deneme yoluyla şifre çözmeyi yeniden uygulama, tanıkları daha düşük maliyetle güncelleme ve sunucu tarafında spam filtresi | Ywallet ve Zkool (“Warp Sync 2”) | Ywallet artık bakımı yapılmıyor; Zkool’ın iddiaları kendilerine aittir |
| Blaze Sync | En yeni bloktan geriye doğru tarama ve eşitleme aşamalarını paralel yürütme | Zecwallet | Tarihsel: Bakım sorumlusu 2022’de görevinden çekildi |
| DAGSync | Bilinen note’lardan başlayıp harcama zincirini izleyerek güncel harcanmamış note’lara ulaşma | Jack Grigg’in (str4d) önerisi, Temmuz 2022 | Öneri; kullanıma sunulduğu doğrulanmadı |
| Gizli bilgi erişimi | Ne istediğinizi gizli tutarken yalnızca kendi verilerinizi getirme | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Araştırma |

## Eşitleme tamamlanmadan harcama ve doğrusal olmayan tarama

Eşitleme tamamlanmadan harcama, tam eşitlemeyi beklemeden cüzdanı açtıktan kısa süre sonra fonlarınızı harcamanızı sağlar. Bunun için bloklar doğrusal olmayan bir sırayla taranır. Cüzdan, Zinciri en eskiden en yeniye doğru işlemek yerine, genellikle eski bloklar hâlâ indirilirken yakın tarihli işlemleri aramak için birkaç aralığı tarar. Yakın tarihli, harcanmamış bir note bulursa bu note hemen harcanabilir hâle gelir. Bunun karşılığında biraz daha fazla bellek ve işlem gücü gerekir.

Zcash Android SDK README’sinde, kararsız özellikler arasında “Spend-before-Sync” algoritması listeleniyor. README, kompakt blok işlemcisinin lightwalletd sunucusundan gelen blokları doğrusal olmayan sırayla işlediğini ve özelliğin hâlâ geliştirme aşamasında olduğunu söylüyor. Aynı README’de, SDK’nın son sürümünün 4.0.0 olacağını belirten bir destek sonu bildirimi de yer alıyor; bu nedenle cüzdanınızın hangi SDK’yı kullandığını kontrol edin.

Zingo’ın [Pepper Sync](/zcash-tech/pepper-sync) uygulaması, bu fikrin yayımlanmış bir örneğidir. Bu crate, blok aralıklarına öncelik verir ve en yüksek öncelikli aralığı önce tarar; ayrıca işlem duraklatılıp sürdürülebilir.

## Slipstream

Slipstream, Znewco, Inc. (Zcash Open Development Lab) tarafından GitHub üzerindeki zodl-inc organizasyonu bünyesinde geliştirilen, Zcash hafif cüzdanları için açık kaynaklı bir eşitleme motorudur. Rust ile yazılmıştır. Kriptografi ve cüzdan mantığını değiştirilmemiş librustzcash crate’lerine bırakır ve orkestrasyon işlerini üstlenir: Blokları paralel getirme, seyrek bir kriptografik taahhüt ağacı, yazma sonrası kalıcılaştırma, zincirin ucunu izleme ve Tor aktarım ilkesi. README’sinde, başvuru yöntemiyle aynı cüzdan veritabanını oluşturduğu belirtiliyor.

README’de, tek bir cüzdanla 4 cihazda yapılan kıyaslamalar yer alıyor. M4 çipli bir MacBook Pro’da eşitlemenin yaklaşık 20 saniyede tamamlandığı, başvuru SDK’sında ise 22 dakika 30 saniye sürdüğü bildiriliyor. 2016 model bir iPad’de ise süreler 4 dakika 43 saniye ve 1 saat olarak veriliyor. Bunlar bağımsız testlerden değil, projenin kendi ölçümlerinden alınmıştır ve kullanılan cüzdanla cihaza bağlıdır. Proje AGPL-3.0-only lisansına sahiptir; ticari lisanslar da mevcuttur.

Ayrıca, 25 Haziran 2026 tarihli bir ZecHub bülteninde, Zodl 3.6.0 sürümünün yeni cüzdanları mevcut Zincir ucundan eşitleyip gereksiz taramaları atladığı bildirildi.

## Warp Sync

Warp, Ywallet’ın geliştiricisi Hanh tarafından geliştirilen bir eşitleme motorudur. 6 Eylül 2024’te Zcash Community Forum’da erken erişim duyurusu yapıldı ve motorun Ywallet’daki motorun yerini alacağı belirtildi. Bu gönderilere göre Warp, deneme yoluyla şifre çözmeyi yeniden uyguladı, tanıkları güncellemek için spam note taahhütlerini göndermeyi ve hash’lemeyi durdurdu ve 32’den fazla çıktısı olan işlemleri atan sunucu taraflı bir spam filtresi kullanıyor. Ayrıca blokların yoğun aralıklarını daha küçük bölümlere ayırıyor.

Geliştiricinin kendi testinde, yerel sunucu kullanılan M1 işlemcili bir Mac Air’de Sapling etkinleştirmesinden itibaren cüzdan yaklaşık 5 dakikada eşitlendi. Spam filtresi olmadan bu süre 1 saat 26 dakikaydı. Bir forum kullanıcısı, uzaktaki bir sunucuyla Intel i7’de yaklaşık 8 dakika sürdüğünü bildirdi. Testte filtre ayrıca 7 işlemi yanlışlıkla attı; bu da filtrelemenin ödünleşimini gösteriyor. Bu veriler bağımsız bir kıyaslamadan değil, geliştiriciden ve bir kullanıcıdan alınmıştır. [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) ve [Warp Sync](https://ywallet.app/warp/) sayfalarına bakın.

> Ywallet artık bakımı yapılmıyor ve Ironwood için güncellenmeyecek; bu nedenle bugün yüklemeniz gereken bir cüzdan değildir. Halefi Zkool’dir. Kendini Ywallet’ın halefi olarak tanımlıyor ve “Warp Sync 2” ile eşitlendiğini söylüyor. Bu hız iddiası geliştiricilerin kendi beyanıdır.

## Blaze Sync

Zecwallet ekibi tarafından geliştirilen Blaze Sync, en yeni bloktan başlayarak blokzinciri geriye doğru tarıyordu. Böylece cüzdan, alınan note’lardan önce harcanan note’ları bulabiliyor ve tam eşitlemeyi beklemeden harcanmamış note’ları kullanılabilir hâle getirebiliyordu. Ayrıca eşitleme aşamalarını (blokları indirme, deneme yoluyla şifre çözme ve tanıkları güncelleme) birbirinden ayırıp paralel yürütüyordu; bu da hız karşılığında daha fazla bellek ve CPU kullanıyordu. Bu artık tarihsel bir bilgidir: Zecwallet’ın bakım sorumlusu Mayıs 2022’de görevinden çekildiğini duyurdu ve yeni bir ekip bulunmazsa cüzdanın sonraki 6 ay içinde kullanımdan kaldırılacağını söyledi ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Haziran 2022’de zingolabs organizasyonu bünyesinde topluluk tarafından bir fork oluşturuldu.

## DAGSync

DAGSync, Jack Grigg (str4d) tarafından 20 Temmuz 2022’de önerilen bir cüzdan eşitleme algoritmasıdır. Bir cüzdanın işlemleri, yönlü çevrimsiz bir grafik (DAG) oluşturur: Fonlar, kaynak işlemlerden harcamalara ve harcanmamış note’lara akar. DAGSync, Zinciri doğrusal olarak taramak yerine bilinen note’lardan başlayıp hedefli şifre çözme kullanarak harcama zincirini izler ve cüzdanın güncel harcanmamış note’larına ulaşır. Amaç, harcanabilir bakiye için bir alt sınıra daha erken ulaşmak, tam bakiyeyi ise daha sonra belirlemektir. Gönderinin yayımlandığı sırada, ECC çekirdek ekibinin bunu Zcash Rust crate’lerinde uygulamak için çalıştığı belirtilmişti. Gönderide algoritmanın kullanıma sunulup sunulmadığı belirtilmiyor; bu sayfada da doğrulanamadı. [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/) gönderisine bakın.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 saniyelik bloklar eşitlemeyi yavaşlatır mı?

NU7 hedef blok süresini 75 saniyeden 25 saniyeye indirdi; bu nedenle cüzdanlar 3 kat fazla blok görüyor. 25 saniyelik öneri için yayımlanan bir topluluk kıyaslamasında, gerçek ana ağ işlemlerini içeren sahte bir lightwalletd kullanılarak Zodl’ın Swift SDK’sında (v0.18.1-beta) tarama süresi ölçüldü. Test, iPhone 17 simülatöründe yapıldı. Orchard eylemlerinin sayısı aynı tutulduğunda, blok sayısının 3 katına çıkması tarama süresine yaklaşık 18 milisaniye (yaklaşık %2) ekledi. Yazar, tarama maliyetinin blok sayısından ziyade eylem sayısını izlediği sonucuna vardı. Önerinin ortak yazarı olan yazar, testi gerçek donanımda değil simülatörde yaptı ve indirme süresini ölçmedi. Bu nedenle sonucu sınırlı olarak değerlendirin ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Daha hızlı taramanın ötesinde

Daha hızlı tarama bile cüzdanın çok miktarda veriye dokunması anlamına gelir. Bunu önlemeye çalışan 2 çalışma alanı var.

- **Gizli bilgi erişimi.** Zcash Foundation, cüzdan kullanıcılarını etkileyen yakın tarihli performans sorunlarını çözüp çözemeyeceğini görmek için [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) üzerinde çalıştı. [Private information retrieval](/zcash-tech/private-information-retrieval), cüzdanın hangi öğeyi istediğini sunucuya bildirmeden bir öğeyi getirmesini sağlar.
- **Ödeme ayrıntılarını zincir dışına taşıma.** [Project Tachyon](/zcash-tech/project-tachyon), ödeme sırlarını iletmek için blokzincir kullanımını sonlandırmayı amaçlayan bir öneridir; böylece cüzdanların deneme yoluyla şifre çözmesi gerekmez. Henüz kullanıma sunulmamıştır.

Zcash Security’nin [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) konulu gönderisi de aynı soruna değiniyor. Bazı cüzdanlar ayrıca bir adrese ait olanlar dışındaki tüm memo verilerini indiriyor; bu, gizliliği artırırken ek kaynak kullanımına yol açıyor.

## Sık yapılan hatalar

- **Sunucunun bakiyenizi bildiğini varsaymak.** Sunucu yalnızca kompakt blokları iletir. Cüzdanınız bunların şifresini kendi anahtarlarınızla yerel olarak çözer ve yorumlar.
- **Eşitlemeyi çok erken durdurmak.** Bazı yöntemler, eşitleme tamamlanmadan yakın tarihli harcanabilir fonları kullanılabilir hâle getirir; ancak eski geçmiş ve note’lar hâlâ işleniyor olabilir.
- **Zcash eşitlemesini şeffaf Zincir eşitlemesiyle karşılaştırmak.** Daha yavaş bir süreç, gizliliği korumanın bedeli olabilir. Cüzdan, herkese açık coin kullanan bir sunucunun hesap bilgilerinizi herkese açık biçimde okuyarak yapacağı işi üstlenir.

## Sık sorulan sorular

<FaqItem q="Why does my wallet take so long to sync?">

Cüzdan, korumalı çıktıların şifresini kendisi çözmeye çalışmalıdır ve gereken çaba, aldığınız ödeme sayısına değil Zincirin büyüklüğüne bağlıdır. Bir süredir kapalı olan cüzdanın eşitlemesi gereken daha çok veri vardır.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Hayır. Sunucu kompakt blokları gönderir ve hangi çıktıların sizin için çözüldüğünü görmez. Hafif cüzdan sunucusunun görebildikleri hakkında [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfasında bilgi bulabilirsiniz.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Doğrusal olmayan tarama yapan cüzdanlarda, evet; cüzdanın bulduğu note’ları harcayabilirsiniz. Eski geçmiş hâlâ yükleniyor olabilir.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Birkaç ekip bu konu üzerinde çalışıyor ve bazıları kıyaslama sonuçları yayımlıyor; ancak bu veriler projelerin kendi beyanlarıdır. Gizli bilgi erişimi ve Tachyon gibi taramayı tamamen ortadan kaldırmayı amaçlayan yöntemler araştırma veya öneri aşamasındadır ve henüz kullanıma sunulmamıştır.

</FaqItem>

## İlgili sayfalar

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - hafif cüzdanların dayandığı lightwalletd altyapısı
- [Viewing Keys](/zcash-tech/viewing-keys) - cüzdanların kendi note’larını tespit edip şifrelerini çözmek için kullandığı anahtarlar
- [Pepper Sync](/zcash-tech/pepper-sync) - doğrusal olmayan tarama kullanan Zingo eşitleme motoru
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - ne istediğinizi açığa çıkarmadan veri getirme
- [Project Tachyon](/zcash-tech/project-tachyon) - deneme yoluyla şifre çözmeyi ortadan kaldırmayı amaçlayan bir öneri
- [FROST](/zcash-tech/frost) - korumalı ZEC için dağıtık imzalama yetkisi

## Kaynaklar

- [Slipstream, GitHub](https://github.com/zodl-inc/slipstream) hakkında
- [DAGSync: Graf tabanlı Zcash cüzdanlar](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Ölçeklenebilir özel para, ölçeklenebilir özel mesajlaşma gerektirir](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
