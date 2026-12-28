<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Cüzdan Senkronizasyonu

> Senkronizasyon, bir cüzdanın kendi korumalı fonlarını bulma yöntemidir. Yavaştır, çünkü Zcash arama işini bir sunucuya yaptıramaz; bu yüzden her cüzdan işin bir kısmını kendisi yapmak zorundadır.

## Kısaca

- Bir sunucu, Bitcoin'de olduğu gibi korumalı bakiyeyi sorgulayamaz; çünkü korumalı işlemler ayrıntılarını gizler.
- Hafif cüzdanlar, lightwalletd gibi bir sunucudan küçük kompakt bloklar indirir ve ilgili verilerin şifresini kendi anahtarlarıyla yerel olarak çözer.
- Bu blokların şifresini çözmek ve işlemek zaman alır; bu nedenle cüzdanlar daha erken harcama yapabilmeniz için daha hızlı yöntemler kullanır.
- Bu yöntemlerin çoğu, hız karşılığında daha fazla bellek veya işlem gücü kullanır.

## Senkronizasyon neden zor

Zcash, işlem ayrıntılarını dışarıdan gizlemek için sıfır bilgi kanıtları (zero-knowledge proofs) kullanır. Zinciri, kilitli kutularla dolu dev bir posta odası olarak düşünün. Şeffaf bir coin söz konusu olduğunda görevli etiketleri okuyabilir ve hangi kutuların size ait olduğunu söyleyebilir. Zcash söz konusu olduğunda etiketler gizlidir; bu yüzden cüzdanınız anahtarlarını alıp kutuları sessizce tek tek denemek zorundadır.

Hafif bir cüzdan, blokzincirin tamamını saklamaz. Bir sunucuya dayanır; ancak sunucu işlem ayrıntılarını göremez, bu yüzden “bakiyem ne kadar?” sorusunu yanıtlayamaz. Zcash bu işi şu şekilde bölüştürür:

1. **Kompakt bloklar.** lightwalletd gibi bir sunucu, tam bir düğümden veri alır ve cüzdanın işlemlerini belirlemesi için gerekenleri tutar. Bu kompakt bloklar, tam bloklardan çok daha küçüktür.
2. **Yerel şifre çözme.** Cüzdan kompakt blokları indirir ve her korumalı çıktının şifresini kendi anahtarlarıyla çözmeye çalışır. Şifresi çözülenler, cüzdanın ödemeleridir. Buna deneme yoluyla şifre çözme denir.
3. **Yerel kayıt tutma.** Bir note'u harcamak için cüzdan ayrıca bir tanık tutar; bu, note'un kriptografik taahhüt ağacında bulunduğunun kanıtıdır. Tanıkları güncel tutmak, senkronizasyon işinin bir parçasıdır.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Bir Merkle ağacı: sekiz işlem ayrı ayrı özetlenir, ardından ikili gruplar halinde tek bir kök özet elde edilene kadar birleştirilir" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Kompakt blokların işlenmesi bile zaman alır; özellikle bloklarda çok sayıda işlem olduğunda. Aşağıdaki yöntemlerin her biri bu bekleme süresini kısaltmanın farklı bir yoludur. Sunucu tarafı için [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfasına bakın.

## Yöntemlere genel bakış

| Yöntem | Temel fikir | Nerede kullanılıyor | Durum |
|---|---|---|---|
| Doğrusal olmayan tarama ve senkronizasyon tamamlanmadan harcama | Harcanabilir note'ların bulunma olasılığı en yüksek aralıkları önce taramak | Zcash Android SDK (kararsız özellik), Zingo'ın [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync yayımlandı; README'sinde SDK özelliği hâlâ geliştirme aşamasındaydı |
| Slipstream | Paralel blok getirme, seyrek kriptografik taahhüt ağacı ve yazma ertelemeli kalıcılık | Zodl'ın arkasındaki şirket Znewco tarafından yayımlandı (AGPL-3.0) | Yayımlandı; kıyaslama sonuçları proje tarafından raporlandı |
| Warp Sync | Deneme yoluyla şifre çözmenin yeniden uygulanması, daha düşük maliyetli tanık güncellemeleri ve sunucu taraflı spam filtresi | Ywallet ve Zkool (“Warp Sync 2”) | Ywallet artık bakımı yapılmıyor; Zkool iddiaları kendisine ait |
| Blaze Sync | En yeni bloktan geriye doğru tarama ve senkronizasyon aşamalarını paralel yürütme | Zecwallet | Tarihsel: bakım sorumlusu 2022'de geri çekildi |
| DAGSync | Bilinen note'lardan harcanmamış güncel note'lara doğru harcama zincirini izleme | Jack Grigg'in (str4d) Temmuz 2022 tarihli önerisi | Öneri; kullanıma sunulduğu doğrulanmadı |
| Gizliliği koruyan getirme | İstediğiniz veriyi ne istediğinizi gizleyerek getirme | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Araştırma |

## Senkronizasyon tamamlanmadan harcama ve doğrusal olmayan tarama

Senkronizasyon tamamlanmadan harcama, tam senkronizasyonu beklemeden cüzdanı açtıktan kısa süre sonra fonlarınızı harcamanızı sağlar. Bu, blokları doğrusal olmayan bir sırayla tarayarak çalışır. Cüzdan, zinciri en eskiden en yeniye işlemek yerine birkaç aralığı tarar; genellikle eski bloklar inmeye devam ederken yakın tarihli işlemleri arar. Harcanmamış yakın tarihli bir note bulursa bu note hemen harcanabilir hâle gelir. Bunun bedeli biraz daha fazla bellek ve işlem gücüdür.

Zcash Android SDK README'si, kararsız özellikleri arasında “Spend-before-Sync” algoritmasını listeler; kompakt blok işlemcisinin lightwalletd sunucusundan gelen blokları doğrusal olmayan sırayla işlediğini belirtir ve özelliğin hâlâ geliştirme aşamasında olduğunu söyler. Aynı README'de, 4.0.0 sürümünün SDK'nın son sürümü olacağını bildiren bir destek sonu duyurusu da bulunur; bu nedenle cüzdanınızın hangi SDK'yı kullandığını kontrol edin.

Zingo'ın [Pepper Sync](/zcash-tech/pepper-sync) uygulaması, bu fikrin yayımlanmış bir örneğidir. Bu crate blok aralıklarına öncelik verir ve en yüksek öncelikli aralığı önce tarar; ayrıca tarama duraklatılıp sürdürülebilir.

## Slipstream

Slipstream, Zcash hafif cüzdanları için Znewco, Inc. (Zcash Open Development Lab) tarafından Rust ile yazılmış ve GitHub üzerindeki zodl-inc organizasyonu tarafından bakımı yapılan açık kaynaklı bir senkronizasyon motorudur. Kriptografi ve cüzdan mantığını değiştirilmemiş librustzcash crate'lerine bırakır ve düzenleme işlerini üstlenir: paralel blok getirme, seyrek kriptografik taahhüt ağacı, yazma ertelemeli kalıcılık, zincirin ucunu izleme ve Tor aktarım politikası. README'si, referans yoluyla aynı cüzdan veritabanını oluşturduğunu belirtir.

README'de tek bir cüzdanla dört cihazda yapılan kıyaslamalar yer alır. M4 çipli bir MacBook Pro'da senkronizasyonun referans SDK'daki 22 dakika 30 saniyeye kıyasla yaklaşık 20 saniye sürdüğü; 2016 model bir iPad'de ise 1 saat 4 dakikaya kıyasla 4 dakika 43 saniye sürdüğü raporlanır. Bunlar bağımsız testler değil, projenin kendi ölçümleridir ve kullanılan cüzdana ve cihaza bağlıdır. Proje AGPL-3.0-only lisansına sahiptir; ticari lisanslar da sunulur.

Ayrıca, ZecHub bülteninin 25 Haziran 2026 tarihli sayısında Zodl 3.6.0 sürümünün yeni cüzdanları mevcut zincir ucundan senkronize ettiği ve gereksiz taramayı atladığı bildirildi.

## Warp Sync

Warp, Ywallet'ın geliştiricisi Hanh tarafından geliştirilen bir senkronizasyon motorudur. Ywallet içindeki motorun yerini alması için 6 Eylül 2024'te Zcash Community Forum'da erken erişim sürümü duyuruldu. Bu gönderilere göre, deneme yoluyla şifre çözmeyi yeniden uyguladı; yalnızca tanıkları güncellemek için spam note taahhütlerini göndermeyi ve özetlemeyi durdurdu; ayrıca 32'den fazla çıktı içeren işlemleri eleyen sunucu taraflı bir spam filtresi kullanıyor. Ağır blok aralıklarını daha küçük bölümlere de ayırıyor.

Geliştiricinin kendi testinde, cüzdanı Sapling etkinleştirmesinden itibaren yerel sunucuyla Mac Air M1 üzerinde yaklaşık 5 dakikada senkronize etti; spam filtresi olmadan bu süre 1 saat 26 dakikaydı. Bir forum kullanıcısı, uzak sunucuyla Intel i7 üzerinde yaklaşık 8 dakika sürdüğünü bildirdi. Aynı testte filtre 7 işlemi de yanlışlıkla eledi; bu, filtrelemenin ödünleşimini gösteriyor. Bu rakamlar geliştiriciyle bir kullanıcıya aittir, bağımsız kıyaslama sonuçları değildir. [forum thread](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) ve [Warp Sync](https://ywallet.app/warp/) sayfalarına bakın.

> Ywallet artık desteklenmiyor ve Ironwood için güncellenmeyecek; bu nedenle bugün kurulacak bir cüzdan değil. Yerini alan Zkool, kendisini Ywallet’ın halefi olarak tanımlıyor ve “”Warp Sync 2”” ile eşitlendiğini söylüyor. Bu hız iddiası geliştiricilerin kendi iddiasıdır.

## Blaze Sync

Zecwallet ekibi tarafından geliştirilen Blaze Sync, en yeni bloktan başlayarak blokzinciri geriye doğru tarıyordu. Böylece cüzdan, alınan note'lardan önce harcanan note'ları bulabiliyor ve tam senkronizasyonu beklemeden harcanmamış note'ları kullanılabilir hâle getirebiliyordu. Ayrıca senkronizasyon aşamalarını (blokları indirme, deneme yoluyla şifre çözme ve tanıkları güncelleme) birbirinden ayırıp paralel yürütüyordu; hız karşılığında daha fazla bellek ve CPU kullanıyordu. Bu tarihsel bir bilgidir: Mayıs 2022'de Zecwallet'ın bakım sorumlusu geri çekildiğini duyurdu ve yeni bir ekip çıkmazsa cüzdanın sonraki 6 ay içinde kullanımdan kaldırılacağını söyledi ([forum thread](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Haziran 2022'de zingolabs organizasyonu altında bir topluluk çatallaması yayımlandı.

## DAGSync

DAGSync, Jack Grigg (str4d) tarafından 20 Temmuz 2022'de önerilen bir cüzdan senkronizasyon algoritmasıdır. Bir cüzdanın işlemleri yönlü çevrimsiz bir grafik (DAG) oluşturur: fonlar kaynak işlemlerden harcamalar yoluyla harcanmamış note'lara akar. DAGSync, zinciri doğrusal taramak yerine bilinen note'lardan cüzdanın mevcut harcanmamış note'larına doğru bu harcama zincirini izler ve hedefli şifre çözme kullanır. Amaç, harcanabilir bakiyenin alt sınırını daha erken sunup tam bakiyeyi daha sonra kesinleştirmektir. Yazı yayımlandığında, ECC çekirdek ekibinin bunu Zcash Rust crate'lerinde uygulamakta olduğu belirtilmişti. Yazı, özelliğin kullanıma sunulup sunulmadığını söylemiyor; bu sayfada da doğrulanamadı. [original post](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/) sayfasına bakın.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Okların yalnızca ileriye yöneldiği ve hiçbir düğüme geri dönmediği; a'dan e'ye beş düğüm içeren yönlü çevrimsiz bir grafik" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 saniyelik bloklar senkronizasyonu yavaşlatır mı?

NU7, hedef blok süresini 75 saniyeden 25 saniyeye düşürdü; bu yüzden cüzdanlar 3 kat fazla blok görüyor. 25 saniyelik blok önerisi için yayımlanan bir topluluk kıyaslaması, Zodl'ın Swift SDK'sında (v0.18.1-beta) bir iPhone 17 simülatöründe tarama süresini ölçtü ve gerçek mainnet işlemlerini içeren sahte bir lightwalletd kullandı. Orchard eylem sayısı aynı tutulduğunda blok sayısının 3 katına çıkması tarama süresine yaklaşık 18 milisaniye (%2 civarı) ekledi. Yazar, tarama maliyetinin blok sayısını değil eylem sayısını izlediği sonucuna vardı. Önerinin ortak yazarlarından olan yazar testi gerçek donanımda değil simülatörde yaptı ve indirme süresini ölçmedi; bu nedenle sonucu sınırlı kabul edin ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Daha hızlı taramanın ötesinde

Daha hızlı tarama bile cüzdanın çok fazla veriye dokunması anlamına gelir. İki çalışma alanı bundan kaçınmaya çalışıyor.

- **Gizliliği koruyan getirme.** Zcash Foundation, cüzdan kullanıcılarını etkileyen güncel performans sorunlarını çözmeye yardımcı olup olamayacağını görmek için [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) yöntemini inceledi. [Private information retrieval](/zcash-tech/private-information-retrieval), cüzdanın sunucuya hangi öğeyi istediğini bildirmeden bir öğe getirmesini sağlar.
- **Ödeme ayrıntılarını zincir dışına taşıma.** [Project Tachyon](/zcash-tech/project-tachyon), ödeme sırlarını iletmek için blokzinciri kullanmayı bırakmayı amaçlayan bir öneridir; böylece cüzdanların deneme yoluyla şifre çözmesi gerekmez. Henüz kullanıma açık değildir.

Zcash Security'nin [scalable private messaging](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) başlıklı yazısı da aynı sorunu ele alır. Bazı cüzdanlar ayrıca bir adrese ait olanlar dışındaki tüm memo verilerini indirir; bu, daha fazla kaynak kullanımı pahasına gizliliği artırır.

## Sık yapılan hatalar

- **Sunucunun bakiyenizi bildiğini varsaymak.** Sunucu yalnızca kompakt blokları iletir. Cüzdanınız bunların şifresini kendi anahtarlarıyla yerel olarak çözer ve yorumlar.
- **Senkronizasyonu çok erken durdurmak.** Bazı yöntemler, senkronizasyon tamamlanmadan yakın tarihli harcanabilir fonları kullanıma açar; ancak eski geçmiş ve note'lar hâlâ işleniyor olabilir.
- **Zcash senkronizasyonunu şeffaf Zincir senkronizasyonuyla karşılaştırmak.** Daha yavaş bir yöntem, gizliliği korumanın bedeli olabilir. Cüzdan, halka açık coin sunucusunun hesabınızı açıkça okuyarak yapacağı işi üstlenir.

## Sık sorulan sorular

<FaqItem q="Why does my wallet take so long to sync?">

Cüzdan, korumalı çıktıların şifresini kendisi çözmeye çalışmak zorundadır ve gereken çaba, aldığınız ödeme sayısına değil Zincir'in boyutuna bağlıdır. Bir süredir kapalı olan cüzdanın telafi etmesi gereken daha fazla veri vardır.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Hayır. Sunucu kompakt blokları gönderir ve hangi çıktıların sizin için çözüldüğünü görmez. Hafif cüzdan sunucusunun gözlemleyebilecekleri [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) sayfasında ele alınır.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Doğrusal olmayan tarama yapan cüzdanlarda, cüzdanın bulduğu note'lar için evet. Eski geçmiş hâlâ yükleniyor olabilir.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Birkaç ekip bu konu üzerinde çalışıyor ve bazıları kıyaslama sonuçları yayımlıyor; ancak bu rakamlar projelerin kendi ölçümleridir. Gizliliği koruyan veri getirme ve Tachyon gibi taramayı tümüyle önleyen yaklaşımlar araştırma veya öneri aşamasındadır ve kullanıma açık değildir.

</FaqItem>

## İlgili sayfalar

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - hafif cüzdanların dayandığı lightwalletd altyapısı
- [Viewing Keys](/zcash-tech/viewing-keys) - cüzdanların kendi note'larını tespit etmek ve şifrelerini çözmek için kullandığı anahtarlar
- [Pepper Sync](/zcash-tech/pepper-sync) - doğrusal olmayan tarama kullanan Zingo senkronizasyon motoru
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - istediğiniz veriyi ne istediğinizi açığa çıkarmadan getirme
- [Project Tachyon](/zcash-tech/project-tachyon) - deneme yoluyla şifre çözmeyi kaldırmaya yönelik bir öneri
- [Wallet Birthday Height](/using-zcash/wallet-birthday-height) - cüzdanı geri yüklediğinizde taramaya başladığı blok
- [FROST](/zcash-tech/frost) - korumalı ZEC için dağıtık imzalama yetkisi

## Kaynaklar

- [Slipstream hakkında GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Grafik farkındalığına sahip Zcash cüzdanlar](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Ölçeklenebilir özel para için ölçeklenebilir özel mesajlaşma gerekir](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
