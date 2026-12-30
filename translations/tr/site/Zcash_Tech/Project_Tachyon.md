<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Tachyon Projesi

<FaqGlance items='[{"label":"Durum","text":"Geliştirme aşamasında olan bir öneri. Etkinleştirilmedi ve NU7 kapsamında değil (6 Kasım 2026'dan beri etkin)"},{"label":"Yazar","text":"Sean Bowe, ilk kez 2 Nisan 2025'te yayımlandı","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet etkinliğinizi izleyen, Zincir'in boyutunu izlemeyen eşitleme"},{"label":"Uzun vadeli hedef","text":"Saniyede 50.000'den fazla özel ödeme"}]' />

## Özet

- Günümüzde korumalı (shielded) bir cüzdan, kendi ödemelerini bulmak için blokzincirin büyük bir bölümünün şifresini çözmeye çalışmak zorundadır. Korumalı eşitlemenin yavaş olmasının temel nedeni budur.
- Tachyon bunun yerine **farkındalıksız eşitleme (oblivious synchronization)** sunar: Cüzdan, her şeyi taramadan ve sunucuya hangi bölümleri istediğini bildirmeden ihtiyaç duyduğu verileri alır.
- Ayrıca ödeme ayrıntılarını blokzincirden çıkarıp ödeme isteğinin içine taşır. Bu, protokolü basitleştirirken cüzdanlara daha fazla sorumluluk yükler.
- Bu bir öneridir, yayımlanmış bir özellik değildir ve Sapling yükseltmesiyle benzer ölçekte bir mühendislik çalışması gerektirir.

## Tachyon'ın çözdüğü sorun

Zcash, ödemenin kime yapıldığını gizler. Mesele tam da budur; ancak bu durum güç bir soruna yol açar: Bir ödemenin kime ait olduğunu kimse anlayamıyorsa, kendi cüzdanınız size yapılan ödemeleri nasıl bulabilir?

Bitcoin'de bu kolaydır. Adresler herkese açıktır, bu nedenle cüzdan bir sunucuya “Bu adrese ne gönderildi?” diye sorabilir ve yanıt alabilir. Zcash cüzdanı bu soruyu soramaz; çünkü bunu yapması, korumalı havuzun gizlemek üzere tasarlandığı bilgiyi açığa çıkarır.

Bu yüzden Zcash farklı bir yöntem kullanır. Gönderen, ödeme ayrıntılarını şifreler ve işlemin içine yerleştirir. Ardından cüzdanınız Zincir'deki işlemleri tek tek inceler ve her birinin şifresini çözmeye çalışır. Denemelerin neredeyse tamamı başarısız olur; başarılı olan az sayıdaki deneme ise sizin ödemelerinizdir. Buna **deneme yoluyla şifre çözme (trial decryption)** denir. Bu yöntem özeldir ve doğrudur, ancak yavaştır.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Sorun, yapılması gereken işin neye bağlı olduğudur. Cüzdanınızın harcadığı emek, aldığınız ödeme sayısına değil Zincir'in ne kadar büyük olduğuna bağlıdır. Hiç ödeme almamış biri, her gün ödeme alan biri kadar iş yapmak zorundadır. Zcash büyüdükçe bu durum herkes için kötüleşir. Önerideki ifadeyle, bu yöntem “ölçeklenebilir değildir”.

## Tachyon neleri değiştiriyor?

Tachyon sorunu temelden ele alır: Blokzinciri artık ödeme sırlarının iletim kanalı olarak kullanmaz.

Bunun yerine ihtiyaç duyduğunuz ayrıntılar, ödeme isteğinin kendisiyle birlikte ve bant dışı olarak iletilir. Bir ödeme isteği, URI veya QR kodu, daha önce işlem içine şifrelenerek yerleştirilen bilgileri taşır. Sean Bowe bunu, Zcash korumalı protokolünde ilk kez **bant dışı ödemeleri (out-of-band payments)** benimsemek olarak tanımlar. Zincir artık bu bilgileri taşımadığında cüzdanınızın Zincir'i taraması için bir neden kalmaz ve deneme yoluyla şifre çözme sorunu ortadan kalkar.

Cüzdanınızın harcama yapabilmesi için hâlâ Zincir'in güncel durumunu bilmesi gerekir. Tasarımın ikinci kısmı olan **farkındalıksız eşitleme**, cüzdanın ihtiyaç duyduğu belirli verileri sunucuya hangi verileri istediğini açıklamadan almasını sağlar.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Cüzdan kullananlar için anlamı

- **Eşitleme süresi artık Zincir'le birlikte uzamaz.** Cüzdanınızın güncel duruma yetişmek için harcadığı süre, Zcash boyutundan ziyade kendi etkinliğinizi izler.
- **Ödemeler, birine hesap pusulası vermeye daha çok benzer.** Ödeme isteği, alıcının ihtiyaç duyduğu bilgileri taşır; bu nedenle gönderen ile alıcı arasındaki iletişim bugün olduğundan daha önemli hâle gelir.
- **Cüzdanlar daha fazla sorumluluk üstlenir.** Zincir artık ödeme ayrıntılarınızın şifrelenmiş bir kopyasını tutmayacağı için cüzdan verilerinizi kaybetmeniz daha önemli sonuçlar doğurur. Yedekleme ve kurtarma, protokol özelliği olmaktan çıkar ve cüzdan yazılımının doğru biçimde ele alması gereken konular hâline gelir.
- **Bazı tanıdık bileşenlerin yeri değişir.** Tachyon, anahtar çeşitlendirmeyi, görüntüleme anahtarlarını ve ödeme adreslerini temel protokolün dışına çıkarıp cüzdan katmanına bırakır. Bu, önerinin önemli sonuçları olabilecek yönlerinden biridir ve üzerinde hâlâ çalışılmaktadır.

## Öneriden bu yana yaşananlar

| Tarih | Olay |
|---|---|
| 2 Nisan 2025 | Sean Bowe, öneriyi yayımlar: [Tachyon: Farkındalıksız Eşitlemeyle Zcash Ölçeklendirme](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 Mayıs 2025 | [Uzak Mesafede Tachyaction](https://seanbowe.com/blog/tachyaction-at-a-distance/) başlıklı devam yazısı, konsensüs ve protokol üzerindeki etkileri ele alır |
| Temmuz 2026 | [Zakura](/zcash-tech/zakura-node), Tachyon ekibiyle Valar Group tarafından ortaklaşa geliştirilen bir tam düğüm olarak yayımlanır |
| 17 Eylül 2026 | NU7 için üzerinde uzlaşılan kapsam, Tachyon'ı içermez ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 Eylül 2026 | İlk olarak Tachyon için geliştirilen Udon bileşeni, ortak bir kriptografi kütüphanesi olan Zakura Common'a eklenerek yayımlanır ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 Kasım 2026 | NU7, yeni bir işlem biçimi olmadan 25 saniyelik hedef blok süreleriyle 3.543.405 numaralı blokta etkinleşir ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

CoinDesk'ın Udon'ın yayımlanmasına ilişkin raporu, sınırlarını dikkatle belirtir: Udon'ın Tachyon'ın hızını göstermediğini ve yükseltmenin etkinleştirme için değerlendirilebilmesi öncesinde daha fazla geliştirme ile güvenlik incelemesi gerektirdiğini söyler. Aynı raporda Sean Bowe ile Dev Ojha'nın belirlediği uzun vadeli hedefin saniyede 50.000'den fazla özel ödeme olduğu da belirtilir.

İkincil bir kaynak olan BigGo Finance'ın Bowe ve Ojha'nın açıklamalarına ilişkin özetine göre plan üç bölümden oluşur: Bir düğümün her korumalı işlem için bir kanıt yerine her blok için bir kanıt doğrulamasını sağlayan özyinelemeli kanıtlar, nullifier kümesinin sıkıştırılması ve cüzdanların hangi ödemelerin kendilerine ait olduğunu açığa çıkarmadan bulabilmesini sağlayan özel bilgi erişimi. Bunu bir teknik özellik belgesi olarak değil, hedeflerin açıklaması olarak değerlendirin.

## Teknik okurlar için daha yakından bakış

Tachyon, Orchard protokolünde geriye dönük uyumlu bir değişiklik olarak tanımlanır. Bu değişiklik ya mevcut Orchard havuzunun yükseltilmesiyle ya da [turnike](/zcash-tech/the-turnstile) aracılığıyla erişilen ayrı bir korumalı havuzla devreye alınabilir. Zcash, Ironwood için aynı mekanizmayı kullanmıştır. Seçim, tasarımı değil devreye alma biçimini etkiler.

Orchard'dan çeşitli özellikleri korur: RedPallas anahtarlarının yeniden rastgeleleştirilmesini, homomorfik değer taahhütlerini ve bağlayıcı imzaları, ayrıca bir cihazın harcama yetkisini devretmeden kanıt oluşturma yetkisini devretmesine imkân tanıyan bölümlenmiş anahtar yapısını.

Ölçeklendirme çalışması, **kanıt taşıyan veri (proof-carrying data)** yaklaşımından yararlanır. Bu teknikte veriler, doğruluğunu kanıtlayan bir kanıtla birlikte taşınır; başka kanıt taşıyan verilerle birleştirildiğinde ise mevcut kanıtları devralan ve genişleten yeni bir sonuç elde edilir. Bu sayede büyük miktarda doğrulanmış iş, küçük ve hızlı doğrulanabilen bir biçime sıkıştırılabilir. Halo, Zcash'ın arkasındaki ekip tarafından keşfedilmiş olup kanıt taşıyan verileri üzerine uygulama geliştirilebilecek kadar pratik hâle getirmiştir.

Üçüncü bileşen, korumalı durum değişikliklerinin iletilme biçimini değiştiren ve imzalama yöntemini de etkileyen **korumalı işlem toplamalarıdır (shielded transaction aggregates)**.

## Çalışmaların mevcut durumu

Tachyon, **yayımlanmış bir özellik değil, bir öneridir**. NU7 için aday olarak belirtilmiş olsa da NU7 artık etkindir ve farklı unsurlar içerir: 25 saniyelik hedef blok süreleri, işlem ücretlerinin yeni bir dağılımı ve 4. sürüm işlemlerinin sona ermesi. Tachyon için herhangi bir etkinleştirme tarihi belirlenmemiştir. Önerinin yazarı, bunun Sapling ile kıyaslanabilir ölçekte bir mühendislik çalışması gerektiren uygulanabilir bir plan olduğunu ve bazı zor soruların bilerek sonraya bırakıldığını belirtir.

İlgili çalışmaların bazıları şimdiden görülebilir. [Zakura](/zcash-tech/zakura-node), ağ düzeyindeki değişikliklerin bir kısmını önceden gösterirken [özel bilgi erişimi](/zcash-tech/private-information-retrieval) araştırması aynı tarama darboğazını farklı bir açıdan ele almayı amaçlar.

## Yaygın yanlış anlamalar

- **Tachyon henüz kullanıma sunulmadı.** Bugün hiçbir cüzdan bunu kullanmıyor ve hiçbir yükseltme bunu etkinleştirmedi.
- **Tachyon, NU7 kapsamında değil.** NU7, 6 Kasım 2026'da bu özellik olmadan etkinleşti. Daha kısa blok sürelerini, ücretlerin yeniden dağıtılmasını ve 4. sürüm işlemlerinin sona ermesini kapsar.
- **Tachyon ile Ironwood aynı şey değildir.** Ironwood, Temmuz 2026'da etkinleşerek Orchard havuzunu ve turnikeyi ele aldı. Tachyon ise ölçeklendirmeye ilişkin, daha sonra sunulmuş ayrı bir öneridir.
- **Tachyon gizliliği azaltmaz.** Amaç, hız uğruna gizlilikten ödün vermek değil, ölçeklendirme maliyetini ortadan kaldırırken defterdeki ayırt edilemezliği korumaktır.
- **zk-SNARK doğrulaması hiçbir zaman darboğaz olmadı.** Öneride, yavaşlığın nedeni kanıtları doğrulamanın maliyeti değil, cüzdanların durumu keşfetme ve bu durumu eşgüdümleme biçimi olarak açıkça belirtilir.
- **Udon, Tachyon değildir.** Tachyon için geliştirilmiş ve ortak yazılımın bir parçası olarak erkenden yayımlanmış bileşenlerden biridir. Ağda herhangi bir şeyi etkinleştirmez.

## Sözlük

| Terim | Anlamı |
|---|---|
| Deneme yoluyla şifre çözme | Size gönderilen işlemleri bulmak için işlemlerin şifresini teker teker çözmeye çalışmak |
| Bant içi sır dağıtımı | Zcash'ın bugün yaptığı gibi ödeme sırrını blokzincirdeki işlemin içine yerleştirmek |
| Bant dışı ödeme | Ödeme ayrıntılarını Zincir üzerinden değil, doğrudan gönderen ile alıcı arasında iletmek |
| Farkındalıksız eşitleme | Cüzdanın ihtiyaç duyduğu Zincir verilerini, hangi verilerin istendiğini açığa çıkarmadan almak |
| Kanıt taşıyan veri (PCD) | Kendi doğruluğuna ilişkin kanıtla birlikte taşınan ve kanıtların birleştirilip sıkıştırılmasına imkân tanıyan veri |
| Korumalı işlem toplamaları | Tachyon'ın korumalı durum değişikliklerini gruplama yöntemi; bunların iletilme ve imzalanma biçimini değiştirir |
| Ledger ayırt edilemezliği | Korumalı işlemlerin birbirinden ayırt edilememesi özelliği |

## Sık sorulan sorular

<FaqItem q="Bu, cüzdanımın eşitlemesini hızlandırır mı?">
Amaç budur. Eşitleme süresi, Zincir'in boyutu yerine kendi etkinliğinizi izler. Henüz yayımlanmış bir şey olmadığı için paylaşılabilecek ölçülmüş bir değer yoktur.
</FaqItem>

<FaqItem q="Şimdi bir şey yapmam gerekiyor mu?">
Hayır. Tachyon bir öneridir. Kabul edilirse olağan bilgilendirmeyle birlikte bir ağ yükseltmesi aracılığıyla kullanıma sunulur.
</FaqItem>

<FaqItem q="Görüntüleme anahtarlarının kaldırılması, okuma erişimini paylaşma olanağını kaybetmek anlamına mı geliyor?">
Öneri, bu özelliği temel protokolün dışına çıkarıp cüzdan katmanına taşır. Uygulamada bunun nasıl görüneceği, yanıtlanmayı bekleyen sorulardan biridir.
</FaqItem>

<FaqItem q="Tachyon yayımlanırsa paramı risk altında olur mu?">
Devreye alma, Orchard yükseltmesi veya turnike aracılığıyla yapılır; her ikisi de değerin herkese açık muhasebe kuralları kapsamında aktarılmasını sağlayacak şekilde tasarlanmıştır. [Ironwood](/zcash-tech/ironwood) sayfasında turnikenin nasıl kullanıldığı açıklanır.
</FaqItem>

## İlgili sayfalar

- [Özel Bilgi Erişimi](/zcash-tech/private-information-retrieval) - aynı cüzdan tarama darboğazını ele alan başka bir yaklaşım
- [Zakura Düğümü](/zcash-tech/zakura-node) - Tachyon ekibiyle Valar Group tarafından ortaklaşa geliştirilen bir düğüm
- [Ironwood](/zcash-tech/ironwood) - Temmuz 2026'da etkinleşen ve sıklıkla Tachyon ile karıştırılan yükseltme
- [Turnike](/zcash-tech/the-turnstile) - Tachyon kendi havuzu olarak devreye alınırsa kullanabileceği mekanizma
- [Kuantum Sonrası Güvenlik](/zcash-tech/post-quantum-security) - protokol üzerinde uzun vadeli çalışmalar
- [Zcash Nasıl Düzenleniyor](/start-here/how-zcash-is-organized) - bu çalışmayı kimin yürüttüğü ve ekosistemin nasıl bir araya geldiği

## Kaynaklar

- [Tachyon: Farkındalıksız Eşitlemeyle Zcash Ölçeklendirme](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 Nisan 2025, ilk öneri
- [Uzak Mesafede Tachyaction](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 Mayıs 2025, konsensüs ve protokol üzerindeki etkiler
- [Sean Bowe'ın blogu](https://seanbowe.com/blog/) - Tachyon serisinin yayımlandığı yer
- [tachyon.z.cash](https://tachyon.z.cash/) - proje sitesi
- [CoinDesk, 29 Eylül 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon'ın Zakura Common'a eklenerek yayımlanması
- [CoinDesk, 6 Kasım 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 etkinleşiyor
