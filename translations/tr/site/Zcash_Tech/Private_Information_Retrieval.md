# Özel bilgi erişimi

## Özet

- Özel bilgi erişimi (private information retrieval) veya PIR, bir cihazın sunucudan veritabanındaki tek bir öğeyi almasını ve sunucunun hangi öğenin istendiğini öğrenmemesini sağlar.
- Zcash buna ihtiyaç duyar; çünkü gizliliği koruyan bir cüzdan, kendini ifşa etmeden sunucuya hangi işlemlerin kendisine ait olduğunu soramaz.
- Bugün cüzdanlar ihtiyaç duyduklarından çok daha fazla veri indirip tarıyor; eşitlemenin yavaş olmasının başlıca nedenlerinden biri bu.
- PIR, cüzdanın yalnızca kendisine ait verileri gizlilik içinde almasını sağlayarak gizliliği korurken bu darboğazı ortadan kaldırabilir.
- Bu, Zcash için etkin bir araştırma alanıdır; kuramsal açıdan güçlüdür ve gerçek cüzdanlarda kullanılabilecek hâle getirilmektedir.
- Canlı bir demo şimdiden kullanıma sunulmuştur: [ZecBlock Private](https://private.zecblock.com), PIR tabanlı ilk eksiksiz Zcash blok gezginidir (işlemler, bloklar ve adresler).

## PIR’ın Zcash için çözdüğü sorun

Zcash, bir işlemin kime ait olduğunu gizler. Bu gizlilik, zor bir soruyu beraberinde getirir: Ağ hangi işlemlerin size ait olduğunu göremiyorsa, kendi cüzdanınız bunları nasıl bulabilir?

Bugün yanıt oldukça nettir. Bir cüzdan, sunucuya hangi işlemlerin kendisine ait olduğunu soramaz; çünkü bu soru, Zcash’ın gizlemeye çalıştığı bilgiyi açığa çıkarır. Bu nedenle cüzdan, bunun yerine çok miktarda veri indirir ve her öğeyi yerel olarak inceleyerek kendisine ait olup olmadığını kontrol eder. Bu yöntem işe yarar ve gizliliği korur, ancak yavaş ve zahmetlidir. Bu tarama, cüzdan eşitlemesinin yavaş hissettirmesinin başlıca nedenlerinden biridir.

İdeal olan, cüzdanın sunucuya tam olarak kendisine ait verileri sorup alabilmesi ve sunucunun ne istendiğini hiçbir zaman öğrenmemesidir. Özel bilgi erişimi tam da bunu sağlar.

## PIR nedir?

Özel bilgi erişimi, istemcinin sunucunun veritabanındaki bir girdiyi okumasını ve sunucuya hangi girdiyi okuduğunu açıklamamasını sağlayan bir kriptografik yöntemdir.

İstediğiniz kitabı alabileceğiniz, ancak kütüphanecinin size hangi kitabı verdiğini asla öğrenmediği bir kütüphane düşünün. İstediğiniz öğeyi alırsınız ve neyle ilgilendiğiniz gizli kalır. PIR, bu fikrin herhangi bir veritabanına uygulanmış matematiksel biçimidir.

Bu kavram kriptografide onlarca yıldır incelenmektedir. İlk olarak 1995’te Chor, Goldreich, Kushilevitz ve Sudan tarafından tanıtılmış; bu araştırmacılar birden fazla sunucuya dayalı yaklaşımı açıklamıştır. İlk tek sunuculu sürüm ise 1997’de Kushilevitz ve Ostrovsky tarafından geliştirilmiştir. Bunu Zcash icat etmemiştir; bu, Zcash’ın artık gerçek ve çözülmesi güç bir soruna uyguladığı, köklü bir araştırma alanıdır.

## PIR nasıl çalışır? Temel düzeyde

PIR geliştirmenin iki genel yolu vardır ve aralarındaki fark önemlidir.

İlk yol birden fazla sunucu kullanır. İstemci, sorgunun bir parçasını birkaç sunucunun her birine gönderir ve yanıtları yerel olarak birleştirir. Tek bir sunucu, ne istendiğini anlayacak kadar bilgi göremez. Bu yöntem verimlidir, ancak sunucuların birbirleriyle iş birliği yapmamasına bağlıdır; gerçek dünyada bunu garanti etmek zordur.

İkinci yol, birden fazla taraf yerine tek bir sunucu ve akıllı kriptografi kullanır. Bu yöntemde istemci, homomorfik şifreleme (homomorphic encryption) adı verilen özel bir araçtan yararlanır. Birden fazla sunucunun birbiriyle iş birliği yapmamasını gerektirmediği için gerçek kullanımlarda en işe yarar yaklaşım budur.

## Mekanizma: Homomorfik şifreleme

Homomorfik şifreleme, veriler şifreli kalırken sunucunun bu veriler üzerinde hesaplama yapmasını sağlayan bir şifreleme türüdür. Sunucu, altta yatan değerleri hiç görmeden doğru bir şifreli yanıt üretir.

Bu yöntemle oluşturulan tek sunuculu PIR’ın temel fikri şöyledir: İstemci bir listedeki üçüncü öğeyi ister. Üçüncü konum için şifrelenmiş bir evet, diğer tüm konumlar içinse şifrelenmiş bir hayır anlamına gelen bir sorgu oluşturur. Sunucu için bu sorgu anlamsız bir gürültüden ibarettir; hangi konumda evet olduğunu anlayamaz.

Ardından sunucu, homomorfik şifrelemenin özel özelliklerini kullanarak veritabanını bu şifreli sorguyla birleştirir; saklanan her öğeyi karşılık gelen şifreli evet veya hayır ile çarpar ve sonuçları toplar. Ortaya, istemcinin istediği öğeyi tam olarak içeren tek bir şifreli paket çıkar ve hangi öğenin istendiği açığa çıkmaz. İstemci paketin şifresini çözer ve öğeyi okur. Sunucu, sorunun ne olduğunu hiçbir zaman öğrenmeden yanıt vermiş olur.

Simetrik PIR (symmetric PIR) adı verilen daha güçlü bir sürüm, ikinci bir güvence daha sağlar: İstemci yalnızca istediği öğeyi öğrenir ve veritabanındaki diğer girdiler hakkında hiçbir şey öğrenmez. Böylece hem veritabanı hem de istemci korunur.

## Teknik okuyucular için daha yakından bir bakış

Modern tek sunuculu şemalar kafes kriptografisi (lattice cryptography) üzerine kuruludur; en yaygın kullanılan varsayım, hatalardan öğrenme (learning with errors) varsayımıdır. İstemcinin sorgusu, hedef dizindeki bir değerin şifrelenmiş hâlinden ve diğer konumlarda sıfır değerinden oluşan bir şifreli metinler vektörüdür. Şifreleme, toplama bakımından homomorfiktir; dolayısıyla sunucu şifreli metinleri toplayabilir ve şifrelerini çözmeden bunları veritabanındaki açık metin girdileriyle çarpabilir.

Sunucu veritabanını bir matris olarak ele alır, şifrelenmiş seçim vektörünü uygular ve istenen satırın şifresi çözüldüğünde elde edildiği tek bir şifreli metin döndürür. Sorgu rastgele gürültüden ayırt edilemediği için sunucu dizin hakkında hiçbir bilgi edinmez.

Tarih boyunca en büyük engel hep maliyet olmuştur. Sunucu, her sorgu için veritabanındaki her girdiye erişmek zorundadır; bu da hesaplama açısından maliyetlidir. Şifreli metinler büyük olduğundan bant genişliği maliyeti de yüksektir. Son araştırmalar, bunu ön işlemeyle ele almaktadır. SimplePIR ve FrodoPIR gibi şemalar sunucunun veritabanını önceden hazırlamasına ve her istemciye küçük bir ipucu vermesine olanak tanıyarak işin büyük bölümünü çevrimdışı aşamaya aktarır; böylece canlı sorgular hızlanır. Yararlı bir ek avantaj olarak, kafes tabanlı yapılar kuantum saldırılarına karşı da dirençli kabul edilir. Bu özellik, Zcash’ın kuantum sonrası gizliliğe yönelik daha geniş kapsamlı geçişiyle uyumludur.

## Zcash’te PIR

PIR, Zcash’ı hem gizli hem de geniş ölçekte hızlı hâle getirme çabasının bir parçasıdır.

Daha önce açıklanan cüzdan tarama darboğazı, çözülmesi hedeflenen sorundur. Valar Group’te yürütülen çalışmalar, cüzdanın kendisine ait verileri sunucudan alabilmesini ve sunucunun hangi girdilerin istendiğini öğrenmemesini sağlayacak özel bilgi erişimi teknikleri geliştiriyor. Somut uygulamalardan biri, nullifier’ları gizlilik içinde kontrol etmektir. Nullifier, bir note harcandığında yayımlanan ve aynı fonların iki kez harcanmasını önleyen benzersiz bir işarettir. Bir cüzdanın çoğu zaman belirli bir nullifier’ın ortaya çıkıp çıkmadığını, başka bir deyişle bir note’un hâlâ harcanmamış olup olmadığını kontrol etmesi gerekir. Bugün bu kontrolü sunucu üzerinden yapmak, hangi note’un sorulduğunu açığa çıkarabilir. Özel bilgi erişimi, cüzdanın hangi nullifier’ı merak ettiğini açıklamadan bu soruyu sormasını sağlar. Herkese açık ilk çalışmalardan biri [pir-client](https://docs.rs/crate/pir-client/0.1.0) Rust crate’idir (sürüm 0.1.0). İki katmanlı bir YPIR sorgusu aracılığıyla nullifier üyelik yokluğu kanıtlarını alır; böylece korumalı oylamaya katılan cüzdanların nullifier kümesinin tamamını indirmesi gerekmez. README dosyası, Valar Group’ın vote-nullifier-pir projesine yönlendirir. Bu çalışma, Project Tachyon ve yeni düğüm yazılımları da dâhil olmak üzere, bugün gizliliği koruyan cüzdanları kısıtlayan performans sınırlarını kaldırmayı amaçlayan diğer ölçeklendirme çalışmalarıyla birlikte yürütülüyor.

Mevcut aşama hakkında dürüst olmak önemlidir. Bu, tamamlanıp kullanıma sunulmuş bir özellik değil; etkin bir araştırma ve mühendislik çalışmasıdır. Kavram köklü, izlenen yön ise bellidir. Ancak PIR’ı sıradan cihazlardaki günlük cüzdanlarda kullanılabilecek kadar verimli hâle getirmek, şu anda üzerinde çalışılan asıl zorlu kısımdır.

## Canlı örnek: ZecBlock Private

Kasım 2026’da ZecBlock, işlem, blok ve adres aramalarında özel bilgi erişimi kullanan gezgin sürümü **ZecBlock Private**’i (private.zecblock.com) kullanıma sundu.

Bu, PIR üzerine kurulmuş ilk eksiksiz Zcash blok gezginidir (işlemleri, blokları ve adresleri kapsar). Daha önceki PIR gezgini demoları, adres bakiyeleri gibi daha sınırlı sorgularla kısıtlıydı.

### Özel aramalar nasıl çalışır?

- Sorgu (işlem kimliği, blok yüksekliği/özeti veya adres), gönderilmeden önce tamamen tarayıcıda şifrelenir.
- Sunucu, hangi kaydın istendiğini öğrenmeden yayımlanmış veri kümesinin tamamını işler.
- Sunucu, yalnızca tarayıcının şifresini çözebileceği tek bir şifreli yanıt döndürür.
- Mevcut bir öğeye yönelik arama ile mevcut olmayan bir öğeye yönelik arama birbirinden ayırt edilemez (istek boyutu ve biçimi aynıdır).

Her aramadan sonra site, gönderilenlerin tam bir özetini göstererek gizlilik özelliğinin kolayca incelenmesini sağlar.

### Doğrulama adımları

Her veri yayını imzalanır. Tarayıcı, her sonucu görüntülemeden önce üzerindeki imzayı doğrular; böylece kötü niyetli veya hatalı çalışan bir sunucu farklı verileri araya sokamaz.

### Verilerin güncelliği

Yeni bloklar birkaç saniyede bir yayımlanır. Özel gezginin verileri genellikle normal ZecBlock gezgininden yaklaşık 20 saniye geridedir.

### Bant genişliği maliyetleri

Sunucunun veri kümesinin tamamına erişmesi gerektiği için PIR, normal bir aramadan daha maliyetlidir:

- İşlem araması: Yaklaşık 1,2 MB veri yüklenir.
- Adres araması: Yaklaşık 0,4 MB veri yüklenir.

Bu, sunucunun sorgu hakkında hiçbir şey öğrenmemesinin pratik maliyetidir.

### İstemci uygulaması

Tarayıcı istemcisi, bir Rust → WebAssembly sarmalayıcısıdır (şu anda `prototype/pir-browser` altındaki ZecBlock deposunda bulunuyor). Valar Group’ın açık kaynaklı PIR kütüphaneleri üzerine kurulmuştur. Sarmalayıcı henüz bağımsız bir npm paketi olarak yayımlanmamıştır, ancak yayımlanması planlanmaktadır.

### Cüzdan PIR’ından farkı

ZecBlock Private, **herkese açık** Zincir verilerinde PIR’ı (hangi işlem, blok veya adrese bakıldığını açıklamadan bilinen bir işlem, blok ya da adresi aramayı) gösterir. Ancak bu, görüntüleme anahtarına ait note’ları gizlilik içinde bulma veya harcanmamış note’lar için nullifier’ları gizlilik içinde kontrol etme gibi daha zor cüzdan sorunlarını çözmez. Bunlar hâlâ etkin araştırma alanlarıdır.

## Yaygın yanlış anlamalar

- PIR, hangi öğeyi istediğinizi gizler; sunucuyla iletişim kurduğunuzu mutlaka gizlemez. Ağ düzeyindeki üst veriler ayrı bir konudur.
- PIR, yalnızca Zcash’a özgü değildir; Zcash’ın cüzdan gizliliğine uyguladığı genel amaçlı bir kriptografik araçtır.
- PIR sayesinde eşitlemenin hızlanması, üzerinde çalışılan bir hedeftir; cüzdanlarda şimdiden bulunan bir özellik değildir.
- Her şeyi indirip yerel olarak taramak, mevcut yöntemdir; gizliliği korur ama yavaştır. PIR, yavaşlığı ortadan kaldırırken gizliliği korumayı amaçlar.

## İlgili sayfalar

- [Zcash Cüzdan Eşitlemesi](/zcash-tech/zcash-wallet-syncing) - Eşitlemenin bugün neden bu şekilde çalıştığını açıklar.
- [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) - PIR’ın geliştireceği hafif istemci modelini açıklar.
- [zk-SNARKs](/zcash-tech/zk-snarks) - Zcash gizliliğinin arkasındaki diğer önemli kriptografik aracı açıklar.
- [Kuantum Sonrası Güvenlik](/zcash-tech/post-quantum-security) - Kafes tabanlı yöntemlerin gelecek için neden önemli olduğunu açıklar.
- [Zingo 2.0 - Pepper Eşitlemesi](/zcash-tech/pepper-sync) - Öncelik sırasına göre tarama yapan bir eşitleme motoru.
- [ZecBlock](https://zecblock.com) - Başlıca herkese açık gezgin.
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - Hem gezgin prototipinde hem de cüzdan araştırmalarında kullanılan PIR kütüphanelerinin geliştiricileri.
