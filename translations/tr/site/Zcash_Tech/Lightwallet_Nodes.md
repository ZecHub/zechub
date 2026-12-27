<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash Hafif Cüzdan Düğümleri

## Kısaca

* Çoğu kişi Zcash kullanırken tüm blokzinciri (blockchain) indirmeyen bir hafif cüzdan (light wallet) kullanır. Cüzdan bunun yerine, bu işi önceden yapmış bir sunucuyla iletişim kurar.
* Birkaç açık kaynaklı sunucu hafif cüzdan protokolünü uygular (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (ilk uygulama, Go) — en uzun geçmişe sahip; v0.7.0 (Aralık 2026), NU8 / kuantum sonrası şeffaf adres desteği ekler.
  - **Zaino** (`zainod`, Rust) — zcashd sonrası dönem için geliştirilmiş dizinleyici; lightwalletd yerine doğrudan kullanılabilir, bakımı artık Umbriel Systems Ltd. tarafından yürütülüyor.
  - **ztreamer** (Rust, Zcash Labs) — herkese açık [fastz.cash](https://fastz.cash) ağına güç veren yüksek performanslı dizinleyici; gömülü veya uzak Zakura desteği sunar.
  - **zingod** (Zingo Labs) — üretimde kullanılan, yüksek iş hacimli dizinleyici; herkese açık uç noktası `zec.global` adresindedir.
  - **Zinder** (Zcash Foundation, alfa) — lightwalletd uyumlu bir bağdaştırıcıya ve kendine ait daha kapsamlı bir API’ye sahip, kendi sunucunuzda barındırabileceğiniz dizinleyici.
  - **zero-indexer** (Shielded Labs) — ek gizlilik için havuz sınırındaki (turnike) işlemleri gruplandırıp karıştıran, özel amaçlı ve tasdikli ön uç.
  - Diğerleri (deneysel veya erken aşamada): zebrad’ın yerel CompactTxStreamer uygulaması, lightwalletd-rs.
* Anahtarlarınız cihazınızdan asla ayrılmaz; sunucu paranızı harcayamaz veya tamamen korumalı işlemlerdeki tutarları ve memoları okuyamaz.
* Sunucunun öğrenebileceği başlıca bilgiler IP adresiniz ve etkinliğinizin zamanlamasıdır. Korumalı işlemler, blokzincirde olanları korur; sunucuyla bağlantınızı değil.
* Tor IP adresinizi tanımlayıcı olmaktan çıkarır; `zcash_client_backend` üzerine kurulu cüzdanlarda kullanılabilir ve ZODL içinde Gelişmiş Ayarlar bölümünde bir ayardır.
* Android için ZODL (3.20.0 ve sonrası), [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) üzerinden kurulan özel bir bağlantıyla IP adresinizi varsayılan olarak gizler: Bir aktarıcı IP adresinizi görür ama isteklerinizi görmez; ZODL ağ geçidi ise isteklerinizi görür ama IP adresinizi görmez.
* Cüzdanınızın kullandığı sunucuyu değiştirebilir veya kendi sunucunuzu çalıştırabilirsiniz. Yukarıdaki sunucuların tümü açık kaynaklıdır ve bir tam düğümden (full node) (Zebra veya Zakura) veri okur.

## Temel Açıklama

Çoğu kişi Zcash kullanırken tüm blokzinciri indirmeyen bir hafif cüzdan kullanır. Cüzdan bunun yerine, bu işi önceden yapmış bir sunucuyla iletişim kurar. Bu sayfa, bu sunucuların ne olduğunu, hakkınızda neleri görüp göremediklerini, bağlantınızı Tor üzerinden nasıl yönlendireceğinizi ve cüzdanınızın kullandığı sunucuyu nasıl değiştireceğinizi açıklar.

Günümüzde hafif cüzdanlara hizmet veren yaygın yazılımlardan bazıları şunlardır. **lightwalletd**, Go ile yazılmış ilk hizmettir. **Zaino**, zcashd kullanımının sonlandırılması çalışmaları kapsamında geliştirilmiş, Rust ile yazılmış daha yeni bir dizinleyicidir. **ztreamer**, Zcash Labs tarafından geliştirilen ve herkese açık fastz.cash ağına güç veren yüksek performanslı bir Rust dizinleyicisidir. **zingod**, Zingo Labs tarafından geliştirilen ve üretimde kullanılan bir dizinleyicidir. **Zinder**, Zcash Foundation tarafından geliştirilen, kendi sunucunuzda barındırabileceğiniz bir dizinleyicidir (alfa). **zero-indexer**, havuz sınırındaki işlemler için Shielded Labs tarafından geliştirilen, gizlilik odaklı özel bir ön uçtur. Deneysel ve erken aşamadaki seçenekler de vardır (zebrad yerel CompactTxStreamer, lightwalletd-rs).

### Hafif cüzdan sunucusu ne yapar?

Hafif cüzdan sunucusu, cüzdanınız ile Zcash blokzinciri arasında yer alır ve cüzdanınıza Zincir’in bant genişliğini verimli kullanan bir görünümünü sunar. Sizin için 3 iş yapar.

Kompakt bloklar sunar. Blokların tamamını göndermek yerine, cüzdanın korumalı adresine gelen bir ödemeyi tespit etmek, note’larının harcandığını belirlemek ve tanıklarını güncellemek için ihtiyaç duyduğu bilgileri taşıyan kompakt bir biçim gönderir.

İşlemlerinizi ağa iletir. Gönderim yaptığınızda cüzdanınız tamamlanmış işlemi sunucuya verir; sunucu da işlemi ağa yayınlar.

Güncel blok yüksekliği ve cüzdanınızın ihtiyaç duyduğu ücret bilgileri gibi Zincir sorgularını yanıtlar.

Cüzdanınız gizli işlemleri yine yerel olarak gerçekleştirir. Anahtarlarınızı tutar, note’larınızı bulmak için bloklarda deneme amaçlı şifre çözme işlemi yapar ve işlemleri cihazınızda oluşturup imzalar.

### Sunucu neleri görebilir, neleri göremez?

Bu noktayı yanlış anlamak kolaydır. Anahtarlarınız cihazınızdan asla ayrılmaz, ancak bu, sunucunun hakkınızda hiçbir şey öğrenmediği anlamına gelmez.

Buradaki başvuru kaynağı [Zcash cüzdan uygulamasının tehdit modeli](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html); konu sizin için önemliyse tamamını okumaya değer. Model birkaç saldırgan türünü ele alır. Bu sayfa açısından önemli olanı, cüzdanınız ile internet arasındaki ve sunucu ile internet arasındaki trafiği izleyebilen saldırgandır. Sunucuyu işleten kişi, cüzdanınız doğrudan onun sunucusuna bağlandığı için zaten kısmen bu konumdadır.

Önce nelerin korunduğuna bakalım. Sunucuyu ele geçirmiş biri de dâhil olmak üzere modeldeki hiçbir saldırgan “kullanıcının kriptografik anahtar materyallerinden herhangi birini (harcama anahtarları, görüntüleme anahtarları, kurtarma ifadesi vb.) öğrenemez”, paranızı çalamaz ve göndermek istemediğiniz parayı göndermenize neden olamaz. Tamamen korumalı işlemlerin içindeki tutarlar ve memolar şifreli kalır.

Korunmayan bilgiler de vardır. Tehdit modeli, trafiği gözlemleyen bir saldırgan karşısındaki şu bilinen zayıflıkları sıralar:

| Zayıflık | Nasıl |
|:--|:--|
| Kim olduğunuzu belirlemek | “Saldırgan kullanıcının IP adresini bilir; bu da kullanıcının gerçek kimliğini öğrenmesini sağlayabilir” |
| Yaklaşık olarak nerede olduğunuzu belirlemek | Konumunuzu yaklaşık olarak belirlemek için IP adresinizi “bir coğrafi konum veritabanında” aramak |
| Korumalı bir işlemi gönderip göndermediğinizi veya alıp almadığınızı ve bunun ne zaman gerçekleştiğini belirlemek | Gönderim “daha fazla bant genişliği kullanır; bağlantı şifreli olsa bile bu görülebilir”. Model, gönderme ve alma eylemlerinin sunucunun kendisi tarafından görülebildiğini belirtir |
| Zaman içinde kaç işlem yaptığınızı saymak | Aynı bant genişliği örüntülerini daha uzun bir süre boyunca gözlemlemek |
| Düzenli ödeme örüntülerini fark etmek | Etkinliğin ne zaman gerçekleştiğini gözlemlemek |
| Bir adresin size ait olup olmadığını anlamak | Bir adresi zaten bilen saldırgan, “o adrese para gönderip cüzdanınızın bunu alması sırasında bant genişliği kullanımında ani artışlar olup olmadığını izleyebilir” |

Model ayrıca olağan durumun “kullanıcı ile lightwalletd sunucusunun işletmecisi arasında bir güven ilişkisi” olduğunu varsaydığını belirtir.

Dolayısıyla dürüst özet şudur: Hafif cüzdan sunucusu paranızı harcayamaz ve korumalı işlemlerinizdeki tutarları veya memoları okuyamaz. Ancak IP adresinizi ve etkinliğinizin zamanlamasını öğrenebilecek konumdadır; bu ikisi birlikte bir kişi hakkında çok şey söyleyebilir. Korumalı işlemler, blokzincirde olanları korur. Tek başlarına sunucuyla bağlantınızı gizlemezler.

## Görsel / Benzetme

Basılmış bütün gazetelerin bulunduğu halka açık bir kütüphane düşünün. Tam düğüm, arşivin tamamını evine götüren bir okurdur. Hafif cüzdan ise bunun yerine kütüphaneciden günlük bir özet isteyen okurdur: Kendisini ilgilendiren bir şey olup olmadığını anlamasına yetecek kadar bilgi taşıyan ince bir sayfa.

Özet mühürlüdür: Kütüphaneci, hangi haberlerin sizin için önemli olduğunu okuyamadan onu hazırlar; siz de evde kendi anahtarınızla açarsınız. Bu özet kompakt bloktur; açma işlemi ise cihazınızda yapılan deneme amaçlı şifre çözme işlemidir.

Ancak kütüphaneci yine de hangi okurun geldiğini, ne zaman geldiğini ve çıkarken ne kalınlıkta bir paket taşıdığını görür. Bunlar IP adresi ve zamanlamadır: Zarf ne kadar iyi mühürlenmiş olursa olsun danışmadan görülebilirler. Tor, kimliği bilinmeyen bir kurye göndermeye benzer: Kütüphaneci aynı paketi teslim eder, ancak artık paketin hangi eve gittiğini bilmez.

## Ayrıntılı İnceleme

### Tor üzerinden yönlendirme

Tor, IP adresiniz ile cüzdan trafiğiniz arasındaki bağı kopararak yukarıdaki tablodaki en güçlü tanımlayıcıyı ortadan kaldırır.

Birçok Zcash cüzdanının temel aldığı Rust kütüphanelerinde bunun desteği vardır. zcash_client_backend, Tor için geliştirilen Rust uygulaması [Arti](https://tpo.pages.torproject.net/core/arti/) üzerine kurulu bir Tor modülü içerir. Böylece cüzdan, ayrı bir Tor istemcisi sunmadan eşitleme, işlem yayınlama ve fiyat sorgularını Tor üzerinden yönlendirebilir.

Zaino geliştiricileri de doğrudan tehdit modeline atıfta bulunarak aynı görüşü savunur: “İstemcilerin kimliklerini Zcash dizinleme sunucularından gizlemek için anonim aktarım protokollerinin (Nym veya Tor gibi) kullanılmasına ihtiyaç vardır.”

**ZODL** içinde Tor, Gelişmiş Ayarlar bölümündeki bir ayardır. Cüzdanın sürüm notları, “meta veri ifşasını azaltmayı tercih eden” kullanıcıları manuel bağlantı moduna ve “Gelişmiş Ayarlar’da Tor özelliğini etkinleştirmeye” yönlendirir. Uygulama ayrıca, bir cüzdanı geri yüklemeden önce Tor özelliğini açmayı önerir; aksi hâlde yeni bir IP adresi tam bir cüzdan geçmişiyle ilişkilendirilebilir.

İki önemli nokta var. Tor IP adresinizi sunucudan gizler, ancak sunucunun yaptığınız isteklerden öğrendiklerini değiştirmez. Ayrıca onion yönlendirmesi gecikmeyi artırdığı için eşitleme daha uzun sürer. Kendi sunucunuzu çalıştırmak ise güven sorununu farklı biçimde çözer; çünkü bu durumda işletmeci siz olursunuz.

### OHTTP üzerinden özel bağlantı

Android için ZODL, 3.20.0 sürümünden (Kasım 2026) bu yana sunucularına varsayılan olarak [Oblivious HTTP](/zcash-tech/oblivious-http) üzerinden bağlanır. Cüzdan, her isteği ZODL OHTTP ağ geçidi için mühürler ve bağımsız bir işletmecinin çalıştırdığı aktarıcı üzerinden gönderir. Aktarıcı IP adresinizi görür ama isteği görmez; ağ geçidi ve arkasındaki lightwalletd ise isteği görür ama yalnızca aktarıcının adresini görür. Bu yöntem sizi yalnızca aktarıcı ve ağ geçidi işletmecileri kayıtlarını birleştirmediği sürece korur ve kendi seçtiğiniz özel bir sunucuyu değil, ZODL sunucularını kapsar.

### Güncel hafif cüzdan sunucuları

Bunların tümü, [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) deposunda tanımlanan aynı gRPC hizmetini uygular (veya uygulamayı hedefler) ya da böyle bir hizmetin önünde yer alır. Bir sunucuyla çalışan cüzdan genellikle diğerleriyle de çalışır; aralarındaki farklar performans, özellikler, olgunluk, ek gizlilik önlemleri ve Zincir verilerini edinme yöntemleridir.

| Sunucu | Durum (Aralık 2026) | Arka uç | Notlar |
|:--|:--|:--|:--|
| **lightwalletd** | Üretimde | JSON-RPC → Zebra / Zakura | Go ile geliştirilen ilk uygulama. v0.7.0 (Aralık 2026), NU8 desteği ekler (kuantum sonrası şeffaf adresler, ZIP 248 v7 ayrıştırması). Varsayılan bağlantı noktası `:9067`. |
| **Zaino** (`zainod`) | Üretimde kullanılabilir | JSON-RPC veya aynı makinedeki Zebra durumu | Zingo ekibinin Rust dizinleyicisi. Son sürümler 0.11.0 civarında. NU7 desteği `feat/nu7` dalında mevcut. TLS varsayılan olarak zorunlu. lightwalletd yerine doğrudan kullanılabilir. |
| **ztreamer** | Üretimde (fastz.cash) | Gömülü veya uzak Zakura | Zcash Labs tarafından geliştirilen yüksek performanslı Rust dizinleyicisi. v0.2+, uzak modu (anlık görüntüden, eş düğümden veya uzak Zakura üzerinden eşitleme) ve P2P CompactTxStreamer desteği ekler. Bölgesel [fastz.cash](https://fastz.cash) ağına güç verir. |
| **zingod** | Üretimde | Doğrulayıcılar + yerel dizinler | Zingo Labs dizinleyicisi. Yüksek iş hacimli, NU7 için hazır. Herkese açık uç noktası `zec.global`. lightwalletd ile aynı protokolü kullanır. |
| **Zinder** | Erken aşama / alfa | Kendi dizini + bağdaştırıcı | Zcash Foundation tarafından geliştirilen, kendi sunucunuzda barındırabileceğiniz dizinleyici. Bir uyumluluk bağdaştırıcısı aracılığıyla CompactTxStreamer iletişimi kurar (ayrıca kendine ait daha kapsamlı bir WalletQuery API’si vardır). Zebra veya Zakura üzerinden veri okur. Herkese açık TLS uç noktaları mevcuttur. |
| **zero-indexer** | Özel amaçlı üretim kullanımı | Mevcut bir hafif cüzdan sunucusunun önündeki ara katman | Shielded Labs tarafından geliştirilen tasdikli ön uç. İşletmecinin bir IP adresini açığa çıkan bir tutarla kolayca ilişkilendirememesi için havuz sınırındaki (turnike) işlemleri (Orchard ve Sapling geçişleri) gruplandırıp karıştırır. Destekleyen cüzdanlarda doğrudan kullanılabilecek bir sunucu adresidir. |
| **zebrad yerel** | Deneysel | İşlem içinde | Zebra bünyesindeki CompactTxStreamer (2026 ortasında birleştirildi). Yalnızca düz metin, TLS yok. Yerel döngü bağlantısı / geliştirme için uygundur; herkese açık kullanıma uygun değildir. |
| **lightwalletd-rs** | Beta | zebrad JSON-RPC veya aynı konumdaki durum verileri | Rust yeniden yazımı. Varsayılan olarak TLS kullanır. Denetlenmemiştir; herkese açık barındırma seçenekleri sınırlıdır. |

**NU8 notu (17 Aralık 2026’da 3.685.000 numaralı blokta etkinleştirildi):** Sunucuların ve cüzdanların kuantum sonrası şeffaf adresleri ve yeni işlem biçimini işleyebilmesi için güncellenmesi gerekir. lightwalletd 0.7.0, referans güncellemedir; diğer sunucular da buna uyum sağlama sürecindedir.

### Zaino, Rust dizinleyicisi

[Zaino](/zcash-tech/zaino), Zingo ekibi tarafından Rust ile yazılmış, zcashd kullanımının sonlandırılması çalışmaları kapsamında lightwalletd yerine geçmek üzere geliştirilmiş bir dizinleyicidir. Zebra veya Zakura tam doğrulayıcısının tuttuğu Zincir verilerini okuyarak hafif istemcilere, tam istemcilere ve blok gezginlerine hizmet verir.

Aktif olarak geliştirilmektedir. Son sürümler (0.11.0 civarında) eşzamanlı çalışmayı iyileştirir ve `GetStandardFee` gibi özellikler ekler. NU7 desteği `feat/nu7` dalında mevcuttur. Mümkün olduğunca lightwalletd ile geriye dönük uyumlu kalmayı hedefler; böylece cüzdanlar yeniden yazılmadan bu sunucuya bağlanabilir. Açıkça devre dışı bırakılmadıkça TLS varsayılan olarak zorunludur.

Zaino için mimari diyagramlar içeren ayrı bir sayfa bulunduğundan, bu sayfa yalnızca hafif cüzdan sunucusu olarak rolünü ele alır.

### ztreamer ve fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs tarafından Rust ile yazılmış yüksek performanslı bir Zcash dizinleyicisi ve hafif cüzdan sunucusudur. Düşük gecikme ve yüksek iş hacmi için tasarlanmıştır; herkese açık [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) dizinleyici ağına güç verir (19 Kasım 2026’da duyuruldu).

fastz.cash, bölgesel uç sunucular çalıştırır (şu anda Frankfurt, Londra, Virginia, Oregon, São Paulo, Singapur ve Osaka’da). Her bölgenin kendi tam düğümü ve yerel ztreamer dizini vardır. TLS bağlantısı düğümde sonlandırılır. Bir GetLatestBlock çağrısına verilen ilk yanıt için dünya genelinde ölçülen medyan süre yaklaşık 35 ms’dir. Blok aralığı eşitlemesinin son lightwalletd sürümlerine göre yaklaşık 3× daha hızlı olduğu bildirilir. Küçük dizin boyutu (~18 GB) sayesinde ek uç konumları kurmak da pratiktir.

Durum ve en yakın uç nokta: [status.fastz.cash](https://status.fastz.cash).

**Gizlilik notu:** fastz.cash ayrıca Valar Group wallet-pir hizmetini çalıştırır. Vizor kullanıcıları, sunucunun hangi note’ların veya aralıkların istendiği konusunda öğrendiği meta verileri azaltan özel eşitleme sorguları için bu hizmeti bugün kullanabilir. Bu, yukarıda açıklanan olağan hafif cüzdan tehdit modeline ek bir gizlilik katmanıdır; Tor kullanımının veya işletmeci seçiminin yerini almaz.

ztreamer açık kaynaklıdır ve bağımsız olarak çalıştırılabilir (gömülü Zakura düğümü veya uzak mod — anlık görüntüden, başka bir ztreamer eş düğümünden ya da uzak bir Zakura düğümünden eşitleme). lightwalletd ve Zaino gibi, hafif cüzdan protokolünü gRPC üzerinden sunar. Aktif olarak geliştirilmektedir ve hem üretim altyapısı hem de gelecekteki hafif cüzdan protokolü iyileştirmeleri için bir deneme ortamı olarak konumlandırılmıştır. v0.2+, uzak mod ve P2P CompactTxStreamer desteği ekledi.

### zingod

[zingod](https://zingolabs.org/zingod/), Zingo Labs tarafından geliştirilen ve üretimde kullanılan bir dizinleyicidir. Bir veya daha fazla güvenilir doğrulayıcıyı (Zebra veya Zakura) takip eder, kendi dizinlerini oluşturur ve standart CompactTxStreamer gRPC hizmetini sunar. Yüksek iş hacimlidir ve NU7 için hazırdır. Herkese açık uç noktası `zec.global` adresindedir (durum: [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder), Zcash Foundation tarafından yayımlanan, Rust ile yazılmış ve kendi sunucunuzda barındırabileceğiniz bir Zcash dizinleyicisidir. Zincir’i bir Zebra veya Zakura tam düğümünden bir kez okur, tutarlı bir görünümünü saklar (bir “döneme” sabitlenmiş olarak) ve bu görünümü aynı anda birden fazla cüzdana, uygulamaya ve gezgine sunar.

Bağlanmanın 2 yolu vardır:

- `CompactTxStreamer` iletişimi kuran lightwalletd uyumlu bir bağdaştırıcı; böylece mevcut hafif cüzdanlar kod değişikliği olmadan bu sunucuya bağlanabilir.
- Daha fazla özellik isteyen istemciler için Zinder tarafından sunulan, daha kapsamlı `WalletQuery` gRPC API’si.

Şu anda alfa aşamasındadır. Yerel API, depolama düzeni ve dağıtım mimarisi hâlâ gelişmektedir. Foundation, hem bağdaştırıcı hem de yerel API için herkese açık TLS uç noktaları çalıştırır. Anahtarlar ve korumalı işlem taraması cüzdanda kalır.

Mimari, gereksinimler (arşiv düğümü, belirli Zebra/Zakura sürümleri) ve kurulum için [Zinder sayfasına](/zcash-tech/zinder) bakın.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer), [Shielded Labs](https://shieldedlabs.net) tarafından geliştirilmiş, özel amaçlı ve tasdikli bir ön uçtur. Genel amaçlı bir hafif cüzdan sunucusunun yerini almak için tasarlanmamıştır. Mevcut bir hafif cüzdan sunucusunun önünde yer alır ve havuz sınırındaki (“turnike”) işlemlere özgü gizlilik sorununu ele almak için tasarlanmıştır.

Korumalı bir note havuz sınırını geçtiğinde (örneğin Orchard veya Sapling dışına taşındığında), turnikenin doğrulanabilmesi için tutar tasarım gereği zincir üstünde görünür hâle gelir. Bu nedenle normal bir hafif cüzdan sunucusunun işletmecisi, işlemi gönderen IP adresini açığa çıkan tutarla ilişkilendirebilir. zero-indexer bu ilişkiyi zayıflatır:

- Küçük bir **ara katman** (tasdikli bir güvenli yürütme ortamında çalışan) normal bir hafif cüzdan sunucusunun önünde yer alır.
- Ara katman, havuz sınırındaki işlemleri bir **merkeze** iletir.
- Merkez, yaklaşık her 60 blokta bir (~25 dakika) işlem grubunu doğrular ve karıştırılmış hâlde yayımlar.
- İşlem sorguları da merkez üzerinden geçer; böylece işletmeci, cüzdanın az önce gönderdiği işlemi sorguladığını kolayca izleyemez.

zero-indexer ara katmanı aynı hafif cüzdan protokolünü (ZIP-307) uygular; dolayısıyla onu destekleyen cüzdanlarda yalnızca farklı bir sunucu adresi kullanmanız gerekir. Herkese açık örnekler arasında `zero.zec.rocks:443` ve `shield.fastz.cash:443` vardır. Tasdik durumu [ZecBlock](https://zecblock.com/network/attestations) üzerinde yayımlanır.

Havuzlar arasında para taşıyorsanız ve işletmecinin IP adresinizi açığa çıkan tutarla ilişkilendirmesine karşı ek koruma istiyorsanız özellikle yararlıdır. Olağan korumalı eşitleme ve gönderimler için isteğe bağlıdır.

### Kendi sunucunuzu çalıştırma

En güçlü seçenek, kendi sunucunuzun işletmecisi olmanızdır; bu, güven sorununu tamamen ortadan kaldırır. Başlıca açık kaynaklı sunucular şunlardır:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alfa)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, özel amaçlı ön uç)

Bunlar bir tam doğrulayıcıdan veri okur; dolayısıyla [Zebra](/zcash-tech/zebra-full-node) veya Zakura da çalıştırmanız gerekir. Tipik kurulumlar:

- Zebra veya Zakura + lightwalletd
- Zebra veya Zakura + Zaino
- Zakura (gömülü veya uzak) + ztreamer
- Zebra veya Zakura + zingod
- Zebra veya Zakura + Zinder (lightwalletd bağdaştırıcısıyla)
- Mevcut hafif cüzdan sunucusu + zero-indexer ara katmanı (turnike gizliliği için)

zec.rocks sunucuları, Zebra ve lightwalletd (veya Zaino) bileşenlerini birlikte çalıştıran açık kaynaklı bir Helm şeması ve Docker Compose kiti olan [Zcash Stack](/guides/zcash-stack) ile dağıtılır.

## Pratik Sonuçlar

### Sunucu listesi

[hosh.zec.rocks](https://hosh.zec.rocks/zec) gösterge paneli (dashboard), herkese açık sunucuları ve bunların durumunu izler; hangilerinin gerçekten çalıştığını kontrol edebileceğiniz yerdir. [status.zec.rocks](https://status.zec.rocks/) hizmetlerin durumunu gösterir. fastz.cash ağı için [status.fastz.cash](https://status.fastz.cash) adresine bakın. zingod için [status.zec.global](https://status.zec.global) adresine bakın.

Bu metin yazılırken herkese açık gösterge panellerinde listelenen sunucular:

| Sunucu | Notlar |
|:--|:--|
| zec.rocks:443 | Bölgesel uç noktalar (endpoints) na.zec.rocks, eu.zec.rocks, ap.zec.rocks ve sa.zec.rocks adreslerinde bununla birlikte listelenir |
| zec-node.cakewallet.com:443 | Cake Wallet alan adında |
| zec.0xrpc.io:443 | Birçok Zincir için ücretsiz, herkese açık uç noktalar sunan ve kapasite maliyetlerini karşılamak için bağış isteyen 0xRPC tarafından işletilir |
| zaino.unsafe.zec.rocks:443 | Bir Zaino örneği. Ana makine adına dikkat edin; bunu deneysel olarak değerlendirin |
| testnet.zec.rocks:443 | Test ağı (testnet); zaino.testnet.unsafe.zec.rocks adresinde bir Zaino test ağı örneği de listelenir |
| rpc.fastz.cash | Zcash Labs tarafından işletilen herkese açık ztreamer ağı. Bölgesel uç noktalar ve durumları için status.fastz.cash adresini kontrol edin. |
| zec.global | Zingo Labs tarafından işletilen herkese açık zingod uç noktası. status.zec.global adresini kontrol edin. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Her zamanki gibi eşitleyin; Orchard/Sapling turnike (turnstile) işlemleri, bunları gruplar hâlinde ve karıştırılmış sırayla yayımlayan ortak bir merkeze gider. Doğrulama (attestation) durumu [ZecBlock](https://zecblock.com/network/attestations) adresindedir. |
| shield.fastz.cash:443 | Zcash Labs’ın zero-indexer sunucusu; zero.zec.rocks ile aynı tasarıma sahiptir. |

Bu listeye güvenmek yerine gösterge panellerini kontrol edin. İşletmeciler değişir ve bunun gibi bir sayfadaki bilgiler eskir.

### Cüzdanınızdaki sunucuyu değiştirme

Güvendiğiniz bir işletmeciyi seçmek, etkinliğinizi farklı işletmecilere dağıtmak veya kendi sunucunuzu kullanmak istiyorsanız bunu yapmanızda fayda var.

Aşağıdaki menü yolları bu sayfa güncellendiğinde doğruydu, ancak cüzdan arayüzleri değişir; bu nedenle bunları kesin bir yol yerine ipucu olarak değerlendirin. Gelişmiş Ayarlar veya sunucu seçeneğini arayın.

#### ZODL

Önceki adı Zashi idi. Sağ üst köşedeki dişli simgesine, ardından Gelişmiş Ayarlar’a gidin. Tor aynı ekrandadır. ZODL ayrıca, sunucunun güncel olmamasından kaynaklanan bir eşitleme hatasında Sunucuyu değiştir kısayolu sunar.

Android uygulamasında 3.20.0 sürümünden itibaren sunucu ekranında üç bağlantı modu bulunur: **Özel** (ZODL sunucularına OHTTP üzerinden bağlanır; varsayılan seçenektir), **Herkese açık** (otomatik olarak seçilen en hızlı herkese açık sunucu) ve **Elle** (özel bir sunucu dâhil, seçtiğiniz sunucu). Güncellemeden önce ayarladığınız özel bir sunucu olduğu gibi kalır.

#### Zkool

Aynı geliştiricinin Ywallet yerine geliştirdiği uygulamadır (Ywallet artık geliştirilmemektedir ve Ironwood sonrasında ağı takip edemez). Hesaplar ekranının üst kısmındaki dişli simgesine (Ayarları Aç) gidin, ardından Hafif Düğüm Sunucusu alanını açın. Yanındaki liste düğmesi bilinen sunucular arasından seçim yapmanızı sağlar; altındaki Doğrudan / Tor / Nym / Proxy anahtarı ise cüzdanın nasıl bağlanacağını belirler.

#### Zingo

Sol üst köşedeki üç çizgili menüye, ardından Ayarlar’a gidin ve aşağı kaydırın.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Sol üst köşedeki üç çizgili menüye, ardından Ayarlar’a ve Gelişmiş’e gidin.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Bu ekran görüntüleri Mart 2025’te alındı ve uygulamalar o zamandan beri yeni sürümler yayımladı; dolayısıyla düğmelerin yerleri değişmiş olabilir.

## Yaygın Hatalar

**Sunucunun işlemlerinizi okuyabildiğini düşünmek**. Okuyamaz. Anahtarlarınız cihazınızda kalır; tamamen korumalı işlemlerdeki tutarlar ve memolar, sunucuyu ele geçirmiş bir saldırgan için bile şifreli kalır.

**“Korumalı” sözcüğünü “anonim bağlantı” anlamında yorumlamak**. Korumalı işlemler, blokzincirde görünen bilgileri korur. IP adresiniz ve etkinliğinizin zamanlaması ayrı bir katmandır; sunucunun gördüğü de tam olarak bu katmandır.

**Tor aracının her izi ortadan kaldırdığını varsaymak**. Tor IP adresinizi sunucudan gizler, ancak sunucunun yaptığınız isteklerden öğrendiklerini değiştirmez ve eşitlemeyi yavaşlatır.

**Bir wiki sayfasındaki sunucu listesine güvenmek**. İşletmeciler değişir. Cüzdanınızı herhangi bir sunucuya yönlendirmeden önce hangilerinin gerçekten çalıştığını [hosh.zec.rocks](https://hosh.zec.rocks/zec) ve [status.fastz.cash](https://status.fastz.cash) üzerinden kontrol edin.

## Özet

Hafif cüzdanlar (light wallets), fazla disk alanı gerektirmeden korumalı havuzu kullanmanızı sağlar; bu iyi bir ödünleşimdir. Yine de neyi feda ettiğinizin farkında olun. Sunucu fonlarınızı alamaz veya korumalı tutarlarınızı okuyamaz, ancak IP adresinizi ve ne zaman işlem yaptığınızı görebilecek konumdadır. Bağlantınızı Tor üzerinden yönlendirin, işletmecinizi bilinçli olarak seçin veya kendi sunucunuzu çalıştırın.

## İlgili Sayfalar

- [Zcash Payment Bilgilerinizi Kimler Görebilir?](/start-here/who-can-see-your-zcash-payment) — aynı soruya başlangıç düzeyinde bir bakış.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — ZODL uygulamasının özel bağlantısının IP adresinizi kendi sunucularından nasıl gizlediği ve Tor ile karşılaştırması.
- [Bir Blok Gezgini Neleri Görebilir?](/zcash-tech/what-a-block-explorer-can-see) — sunucuda görülenlerin aksine zincir üstünde nelerin görünür olduğu.
- [Zaino](/zcash-tech/zaino) — mimari diyagramları ve Rust indeksleyicisinin daha geniş kapsamlı rolü.
- [Zinder](/zcash-tech/zinder) — Zcash Foundation tarafından geliştirilen ve lightwalletd ile uyumlu bir adaptör aracılığıyla hafif cüzdanlara hizmet veren alfa aşamasındaki indeksleyici.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — hafif cüzdan sunucusunun veri aldığı doğrulayıcı.
- [Zakura Düğümü](/zcash-tech/zakura-node) — alternatif tam düğüm (Zebra temel alınarak geliştirilmiştir; budama ve anlık görüntüleri destekler).
- [Zcash Cüzdan Eşitlemesi](/zcash-tech/zcash-wallet-syncing) — sunucunun gönderdiği kompakt blokların cüzdanınız tarafından nasıl işlendiği.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — fastz.cash ağının kullandığı yüksek performanslı Rust indeksleyicisi.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs üretim indeksleyicisi.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — özel havuz sınırındaki geçişler için Shielded Labs doğrulamalı ön uç.

**Son güncelleme:** Aralık 2026
