<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard, NU5'ün 1.687.104 numaralı blokta (31 Mayıs 2022 UTC) tanıttığı korumalı ödeme protokolüdür. Orchard havuzu, Zcash'in NU6.3 (Ironwood) ile 28 Temmuz 2026'da yalnızca harcamaya açık hâle gelene kadar birincil korumalı havuzuydu.

Buradan öğrenecekleriniz: Bir Orchard işleminin nasıl oluşturulduğu, Sapling ile karşılaştırıldığında nelerin değiştiği ve “Orchard” ifadesinin artık hem kullanımdaki bir protokolü hem de fonların yalnızca çıkabildiği bir havuzu neden adlandırdığı.

Orchard, Zcash'in [Sprout](../zcash-tech/sprout) ve [Sapling](../zcash-tech/sapling)'den sonraki üçüncü korumalı protokolüdür. [ZIP 224](https://zips.z.cash/zip-0224) belgesinde tanımlanır ve tüm ayrıntılarıyla [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf) içinde açıklanır. [NU5](../zcash-tech/nu5) ile birlikte, sürüm 5 işlem biçimi ([ZIP 225](https://zips.z.cash/zip-0225)) ve birleşik adresler ([ZIP 316](https://zips.z.cash/zip-0316)) ile etkinleştirildi. ZIP 224, özgün yazar olarak Ying Tong Lai'yi; sahipleri olarak da Daira-Emma Hopwood, Jack Grigg, Sean Bowe ve Kris Nuttycombe'u gösterir. Referans uygulama, [`orchard`](https://github.com/zcash/orchard) Rust crate'idir ve kanıtları [Halo](../zcash-tech/halo) 2 ile oluşturulur.

Bunun önemi. ZIP 224, Zcash'in neden yeni bir korumalı protokole ihtiyaç duyduğuna dair iki gerekçe sunar. Sprout ve Sapling kanıtları, güvene dayalı kurulum törenlerinden elde edilen parametrelere dayanır ve bu parametrelerin ardındaki sırrı öğrenen herkes sahte kanıtlar oluşturup sahte ZEC üretebilir. Ayrıca iki protokol de özyinelemeli kanıt oluşturmanın bilinen verimli yöntemleriyle çalışmaz; oysa Zcash, daha sonra ölçeklendirme için bunu istiyordu. Orchard ikisini de çözer: Halo 2 güvene dayalı kurulum gerektirmez ve Orchard eğrileri, gelecekteki bir yükseltmede özyineleme mümkün olacak şekilde seçilmiştir. Üstelik bir Orchard işlemi, kendi yapısı hakkında bir Sapling işleminden daha az bilgi verir. Orchard havuzu artık yeni yatırımları kabul etmiyor, ancak protokol kullanılmaya devam ediyor: [Ironwood](../zcash-tech/ironwood) havuzu, düzeltilmiş bir devreyle bu protokolü çalıştırıyor.

## Özetle

- Orchard, NU5 ile birlikte 1.687.104 numaralı blokta (31 Mayıs 2022 UTC) etkinleştirildi. ZIP 224, Sapling ile karşılaştırıldığında nelerin değiştiğini listeler.
- Bir Orchard işlemi, **eylemlerden** oluşan bir paket içerir. Her eylem bir note harcar ve bir note oluşturur; bu iki taraftan biri sıfır değerli bir sahte öğe olabilir. Tek bir Halo 2 kanıtı paketin tamamını kapsar.
- Sapling'in Groth16 kanıtlarının ve BLS12-381/Jubjub eğrilerinin yerini Halo 2 ile Pallas/Vesta eğri döngüsü alır; böylece güvene dayalı kurulum gerekmez.
- Tek başına bir Orchard adresi yoktur. Orchard alıcıları, birleşik adreslerin (`u1…`) içinde yer alır.
- NU6.3'ten (28 Temmuz 2026) bu yana Orchard havuzu yalnızca harcamaya açıktır. Orchard protokolü Ironwood havuzunda kullanılmaya devam eder ve Orchard alıcısına ödeme yapan güncel bir cüzdan, fonları Ironwood içine gönderir.

## Görsel benzetme

Bir Sapling işlemi, biri giden diğeri gelen paketler için olmak üzere iki gişesi olan bir postane gibidir. Kimse paketlerin içine bakamaz, ancak sıradaki herkes her gişeyi kaç kişinin kullandığını sayabilir. Orchard, gişelerin yerine birbirinin aynı bir sıra kabin koyar. Her kabinde bir kapalı paket verip bir tane alırsınız; paketlerden bazıları bilerek boş bırakılır. Dışarıdan kabinleri sayabilirsiniz, ancak paketlerden kaçının gerçek olduğunu anlayamazsınız.

## Protokol ve havuz

NU6.3'ten bu yana ZIP'lerde bu ad iki farklı şeyi ifade eder ([ZIP 229](https://zips.z.cash/zip-0229)):

| Terim | Anlamı |
|---|---|
| Orchard protocol | Kriptografik tasarım: Pallas ve Vesta eğrileri, Sinsemilla karması, Action devresi ve note'ların, note taahhütlerinin, nullifier'ların, anahtarların ve note şifrelemesinin çalışma biçimi |
| Orchard pool | NU5'in oluşturduğu değer havuzu; kendi note taahhüt ağacı, anchor'ları ve zincir üstü değer havuzu bakiyesi vardır. NU6.3'ten bu yana yalnızca harcamaya açıktır |
| Ironwood pool | Orchard protokolünün ikinci havuzu; NU6.3 ile oluşturulmuş, kendine ait ağacı ve bakiyesi vardır |

Bu sayfa protokolü ele alıyor. Havuzun durumu ve Ironwood'a geçiş hakkında bilgi için [Ironwood](../zcash-tech/ironwood) ve [Shielded Pools](../using-zcash/shielded-pools) sayfalarına bakın.

## Orchard nasıl çalışır

Orchard işlemleri **eylem tanımlarından** oluşturulur. Her eylem, bir harcama ile bir çıktıyı eşleştirir: Bir note'u kullanır ve yenisini oluşturur. Her iki yarıdan biri, yeri dolduran sıfır değerli bir sahte note olabilir. Bir işlemdeki tüm eylemler birlikte Orchard paketini oluşturur.

Sapling farklı çalışır. Ayrı Harcama ve Çıktı tanımları vardır; bu nedenle herkes bir işlemdeki harcamaları ve çıktıları sayabilir. [Orchard tasarım notları](https://zcash.github.io/orchard/design/actions.html) bu ödünleşimi açıklar. Sprout'in JoinSplits yapısı, işlemin şeklinin bir kısmını gizliyordu ama hantaldı. Sapling'ün harcama ve çıktıları ayıran yapısı, çıktı oluşturmayı çok daha ucuz hâle getirdi ama işlemin şeklini açığa çıkardı; bu yüzden işlem oluşturucu, işlemleri en az bir harcama ve iki çıktı içerecek şekilde doldurur. Eylemler, değeri Sapling tarzı değer taahhütleriyle dengelemeyi sürdürürken şekli gizlemeyi yeniden sağlar. Bir cüzdan kullanılmayan yarıları sahte öğelerle doldurabilir ve tam sahte eylemler ekleyebilir; böylece eylem sayısı, işlemde kaç gerçek harcama ve çıktı olduğunu açığa çıkarmaz.

Bir Orchard paketi, paketteki her eylemi kapsayan **tek bir Halo 2 kanıtı** taşır; düğümler bunu Orchard doğrulama anahtarına göre denetler. Kanıt, diğer şeylerin yanı sıra, harcanan her gerçek note'un note taahhüt ağacında bulunduğunu gösterir. Bunu kanıtlayan Merkle yolu, kanıtın gizli girdisidir ve hiçbir zaman yayımlanmaz. Bir paketteki tüm eylemler aynı **anchor**'ı, önceki bir bloktaki Orchard note taahhüt ağacının kökünü kullanır.

Her eylem, şu alanları zincir üstüne yazar ([ZIP 225](https://zips.z.cash/zip-0225)):

| Alan | Boyut | İşlevi |
|---|---|---|
| Value commitment (`cv`) | 32 bayt | Tutarları göstermeden paketin dengelenebilmesi için harcanan note'un değeri ile yeni note'un değeri arasındaki farka taahhüt eder |
| Nullifier (`nf`) | 32 bayt | Hangi note olduğunu göstermeden harcanan note'u kullanılmış olarak işaretler |
| Randomized verification key (`rk`) | 32 bayt | Eylemin harcama yetkilendirme imzasının doğrulandığı anahtar |
| Note commitment (`cmx`) | 32 bayt | Note taahhüt ağacına eklenen yeni note'un taahhüdü |
| Ephemeral key | 32 bayt | Yeni note'u şifrelemek için kullanılan tek kullanımlık bir Pallas açık anahtarı |
| Note ciphertext (`encCiphertext`) | 580 bayt | Alıcı için şifrelenmiş yeni note ve memo alanı |
| Outgoing ciphertext (`outCiphertext`) | 80 bayt | Gönderenin, kendi [outgoing viewing key](../zcash-tech/outgoing-view-keys) anahtarıyla daha sonra gönderdiği şeyi çözmesini sağlar |

Paketin eylemler dışında kalan bölümleri; paketin tamamındaki harcamaları ve çıktıları açıp kapatan bir bayrak baytı, havuza giren veya havuzdan çıkan net değer (`valueBalanceOrchard`), anchor, kanıt, her eylem için bir adet 64 baytlık harcama yetkilendirme imzası ve değer taahhütlerini `valueBalanceOrchard`'e bağlayan bir binding imzasıdır. Her eylem 820 bayt, kanıt ise 2.720 bayt artı eylem başına 2.272 bayt yer kaplar. Kesin düzen için ZIP 225'e ve protokol belirtiminin Action Descriptions bölümüne bakın.

## Sapling'ten neler değişti

ZIP 224, Orchard'i Sapling'in tasarımını yakından izleyen bir yapı olarak tanımlar; farklar şunlardır:

| | Sapling | Orchard |
|---|---|---|
| Kanıt sistemi | Çok taraflı törenden elde edilen parametrelerle Groth16 | Güvene dayalı kurulum gerektirmeyen, PLONKish aritmetikleştirmesi kullanan Halo 2 |
| Eğriler | İçinde Jubjub eğrisi bulunan BLS12-381 | Bir döngü oluşturan Pallas ve Vesta |
| İşlem parçaları | Ayrı Harcama ve Çıktı tanımları | Her biri bir harcama ile bir çıktıyı birleştiren eylemler |
| Kanıtlar | Her harcama ve her çıktı için birer tane | Her paket için bir tane |
| Note taahhütleri ve ağaç için karma | Bowe–Hopwood Pedersen karması | Sinsemilla |
| Nullifier işlevi | BLAKE2s | Poseidon ve bir eğri noktası |
| İmzalar | RedJubjub | RedPallas |
| Diversifier'lar | Yalnızca bazı diversifier'lar geçerli bir adres sağlar | Her diversifier geçerli bir adres sağlar |
| Adres biçimi | `zs…` Sapling adresleri | Tek başına adres dizgesi yoktur; Orchard alıcıları birleşik adreslerin (`u1…`) içinde yer alır |
| ZIP 32 anahtar türetimi | Hardened ve non-hardened | Yalnızca hardened |

Bunlardan birkaçını açıklamak gerekir:

- **Pallas ve Vesta.** Her eğrideki nokta sayısı, diğer eğrinin taban alanının büyüklüğüne eşittir; çifti bir döngü yapan da budur. Pallas, Orchard'in anahtarlarının, note'larının ve imzalarının kullandığı “uygulama eğrisi”dir. Vesta ise Halo 2 kanıtlarının üzerinde hesaplandığı “devre eğrisi”dir. ZIP 224 döngünün yalnızca yarısını kullanır. Halo 2'nin özyinelemeli kanıt desteği gibi döngünün tamamı da gelecekteki yükseltmelere bırakılmıştır; Orchard kanıtları özyinelemeli değildir.
- **Sinsemilla.** Halo 2 devrelerinde hesaplama maliyeti düşük olacak şekilde tasarlanmış bir karmadır. Orchard bunu note taahhütleri, gelen görüntüleme anahtarı ve note taahhüt ağacı için kullanır.
- **Hata vermeyen bir grup karması.** Sapling, adres noktalarını başarısız olabilen bir karma ile türetirdi; bu yüzden yalnızca bazı diversifier'lar işe yarardı. Orchard, her zaman başarılı olan “simplified SWU” yöntemiyle eğriye karma uygular; böylece her diversifier geçerli bir adres sağlar.

## Anahtarlar ve adresler

Orchard'in anahtar ağacı, Sapling'inkine oldukça benzer; ZIP 224'te ve anahtarlara dair [Orchard tasarım notlarında](https://zcash.github.io/orchard/design/keys.html) listelenen basitleştirmeler uygulanmıştır:

- Bir harcama anahtarı, imzalama için **harcama yetkilendirme anahtarını**, **nullifier türetme anahtarını** (`nk`) ve `rivk` adlı bir rastgeleleştiriciyi sağlar. **Tam görüntüleme anahtarı**, harcamayı doğrulama anahtarı `ak`, `nk` ve `rivk` bileşenlerinden oluşur.
- **Gelen görüntüleme anahtarı**, `ak` ve `nk` için bir Sinsemilla kriptografik taahhüdüdür; **giden görüntüleme anahtarı** ise yanında bulunmak yerine tam görüntüleme anahtarından türetilir.
- Sapling'in ek nullifier sırrı `nsk` kaldırılmıştır. İmza düzeninin bozulması ihtimaline karşı bir güvenceydi; ancak tasarımcılar, Sapling kanıtlarının işlem oluşturan cihazda oluşturulması gerektiğini, donanım cüzdanı gibi küçük bir cihazda oluşturulamayacağını belirtiyor. Bu nedenle `nsk`, uygulamada tam görüntüleme anahtarı kadar güvenli tutuluyordu.
- Her diversifier geçerli bir adres sağlar; dolayısıyla tek bir hesap istediği kadar ilişkilendirilemez [diversified addresses](../zcash-tech/detecting-shielded-payments) dağıtabilir.

ZIP 224, tek bir Orchard adresi, gelen görüntüleme anahtarı veya tam görüntüleme anahtarı için Bech32 kodlaması tanımlamaz. Bunlar yalnızca ZIP 316'nın birleşik kodlamalarının içinde yer alır; bu kodlamalarda Orchard alıcısının tür kodu `0x03`'dir. Orchard harcama anahtarları istisnadır ve kendilerine ait bir Bech32m kodlamaları vardır. Birleşik adresin parçalarının nasıl bir araya geldiğini görmek için [Görsel Zcash Adresleri](../guides/visualizing-zcash-addresses) sayfasına bakın.

[ZIP 32](https://zips.z.cash/zip-0032), Orchard anahtarlarını yalnızca hardened adımlarla, `m_Orchard / 32' / coin_type' / account'` yolu üzerinden bir tohumdan türetir. Coin türü, SLIP 44'te kaydedilmiş türdür; Zcash için 133, tüm test ağları içinse 1'dir. ZIP 32 ayrıca her hesap için bir dahili anahtar tanımlar; böylece para üstü, cüzdanın kimseye vermediği bir adrese gönderilir.

## Note'lar, nullifier'lar ve taahhüt ağacı

Bir Orchard note, alıcının adresini, değeri, rho adlı bir değeri, bir miktar rastgeleliği ve taahhüdü için gereken rastgeleliği kaydeder. Sapling note'larında [ZIP 212](https://zips.z.cash/zip-0212) sonrasında olduğu gibi, rastgelelik de rastgele bir tohumdan türetilir.

Rho, aynı eylemde harcanan note'un nullifier'ı olarak belirlenir. Nullifier'lar hiçbir zaman tekrarlanmadığından, her yeni note benzersiz bir rho alır. Bu, harcama sahte olsa bile her çıktının harcamayla aynı eylemde yer alması sayesinde işler. [Orchard nullifier'lara dair tasarım notları](https://zcash.github.io/orchard/design/nullifiers.html), harcanamayan note'ları kabul ettiren saldırılara karşı dayanıklılığı, tasarımın hedeflediği özellikler arasında sayar.

Nullifier; `nk`, rho, note'un rastgeleliği ve taahhüdü kullanılarak Poseidon karması ve sabit bir eğri noktasıyla hesaplanır. `nk` olmadan hiç kimse bir nullifier'ı harcadığı note ile ilişkilendiremez. `nk` tam görüntüleme anahtarının parçası olup gelen görüntüleme anahtarının parçası olmadığından, gelen görüntüleme anahtarı ödemelerin gelişini görebilir ama ne zaman harcandıklarını anlayamaz.

Orchard, Sapling'ün ağaç yapısını korur: sabit derinliği 32 olan, taahhütlerin blok sırasına göre eklendiği tek bir genel note taahhüt ağacı. Geçerli bir anchor, blok sınırındaki ağacın köküdür. Farkı, ağacın Sinsemilla ile karma edilmesidir ([Orchard taahhüt ağacına dair tasarım notları](https://zcash.github.io/orchard/design/commitment-tree.html)).

## Havuzun kenarındaki turnike

Değer, Orchard havuzuna yalnızca `valueBalanceOrchard` alanı üzerinden girer veya çıkar. Hiçbir havuzun bakiyesinin negatife düşemeyeceğini belirten konsensüs kuralıyla ([ZIP 209](https://zips.z.cash/zip-0209)) birlikte bu, bir turnike oluşturur. ZIP 224 bunun etkisini açıklar: Orchard içindeki sahte para üretme hatası Orchard havuzunda kalır; daha eski bir havuzdaki sahte para üretme hatası ise Orchard varlıklarını artıramaz. Bunun bedeli, Orchard havuzundan Orchard olmayan herhangi bir yere değer gönderildiğinde tutarın zincir üstünde görünmesi ve ZIP 224'ün cüzdanlardan bunu kullanıcılarına açıkça belirtmelerini istemesidir. Havuz bakiyelerinin nasıl denetlendiğini görmek için [Turnike](../zcash-tech/the-turnstile) bölümüne bakın.

## Bugün Orchard

Orchard devresi, Haziran 2026'da [NU6.2](../zcash-tech/nu6-2) tarafından düzeltildi ([ZIP 257](https://zips.z.cash/zip-0257)). NU6.3 sürümünde, 28 Temmuz 2026'da 3.428.143 numaralı blokta Orchard havuzu yalnızca harcama yapılabilir hâle geldi ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Hiçbir işlem Orchard havuzunun bakiyesini artıramaz.
- Orchard havuzundaki her eylem, çıktısını harcadığı note ile aynı alıcıya göndermelidir. Kendi fonlarınızı taşıyabilir veya yeniden dengeleyebilirsiniz; ancak havuz içinde başka birine ödeme yapamazsınız.
- Coinbase işlemleri, Orchard havuzu eylemleri içeremez.

[Ironwood](../zcash-tech/ironwood) havuzu, düzeltilmiş devreyi, 6. sürüm işlemleri ve kuantum saldırılarına karşı kurtarılabilir note'ları içeren Orchard protokolünü kullanır ([ZIP 2005](https://zips.z.cash/zip-2005)). Birleşik adresler çalışmaya devam eder: alıcı, bir havuza değil Orchard protokolüne aittir ve aynı gelen görüntüleme anahtarı her iki havuzdaki note'ları da bulur. NU6.3 sürümünü destekleyen bir cüzdan, Orchard alıcısına yönelik her ödemeyi Ironwood havuzuna gönderir ([ZIP 326](https://zips.z.cash/zip-0326)).

Devrenin hatasının ZEC oluşturmak için kullanıldığına dair kamuya açık bir kanıt yoktur; ancak bu, Orchard havuzunun içinden kanıtlanamaz. Bu nedenle Orchard değeri artık, toplamının sayıldığı [turnikeden](../zcash-tech/the-turnstile) çıkar.

## Orchard ne yapmaz

- **Özyineleme.** Halo 2 ve Pallas/Vesta döngüsü özyinelemeli kanıtları destekler, ancak Orchard bunları kullanmaz. ZIP 224, tek bir yükseltmede tüm ölçeklendirme tasarımını devreye almak yerine özyinelemeyi bilerek sonraya bıraktı.
- **Diğer varlıklar.** [Zcash Korumalı Varlıklar](../zcash-tech/zcash-shielded-assets), OrchardZSA olarak, Orchard protokolünün bir uzantısı şeklinde tanımlanmıştır ([ZIP 226](https://zips.z.cash/zip-0226) ve ZIP 227); bu protokolün note’ları ayrıca bir varlık tabanı da saklar. Her iki ZIP de hâlâ taslaktır ve sıradan Orchard note’ları yalnızca ZEC taşır.
- **Havuz geçişlerini gizleme.** Yukarıda açıklandığı gibi, değerin Orchard havuzundan Ironwood havuzuna, Sapling havuzuna veya şeffaf bir adrese taşınması miktarı gösterir.

## Sık Yapılan Hatalar

- **“Orchard ortadan kalktı.”** Orchard havuzu yalnızca harcama yapılabilir; ancak Orchard protokolü Ironwood havuzunda çalışmayı sürdürür.
- **“Her eylemin kendi kanıtı vardır.”** Tek bir Halo 2 kanıtı bütün demeti kapsar.
- **“Dört eylem, dört ödeme demektir.”** Demetler sahte harcamalar ve çıktılarla doldurulur; bu nedenle sayı, kaç tane gerçek eylem olduğunu göstermez.
- **“Orchard kendine ait bir adres biçimine sahiptir.”** Öyle değildir. Orchard alıcıları yalnızca birleşik adreslerin içinde görünür.
- **“Güvene dayalı kurulum yoksa hata da yoktur.”** Halo 2 töreni ortadan kaldırır; ancak bir kanıt, arkasındaki devre kadar güvenilirdir. 2026'daki güvenlik açığı, Orchard devresinin uygulanışındaydı.
- **“Eski birleşik adresime ödeme yapmak, fonları kapatılmış havuza koyar.”** Güncel bir cüzdan, Orchard alıcısına yönelik ödemeyi Ironwood havuzuna gönderir.

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Action | Tek bir birim olarak işlenen bir harcama ve bir çıktı; taraflardan biri sahte olabilir |
| Bundle | Bir işlemdeki tüm Orchard eylemleri; tek bir kanıt ve tek bir bağlayıcı imzayla birlikte |
| Dummy note | Bir eylemin yarısını dolduran sıfır değerli note; böylece işlemin gerçek yapısı gizli kalır |
| Nullifier | Bir note harcandığında yayımlanan ve aynı note'un iki kez harcanmasını engelleyen benzersiz etiket |
| Anchor | Bir demetin kanıtının başvurduğu note kriptografik taahhüt ağacının kökü |
| Pallas and Vesta | Orchard arkasındaki eğri çifti: anahtarlar ve note'lar için Pallas, kanıtlar için Vesta |
| Sinsemilla | Halo 2 devrelerinde hesaplanması düşük maliyetli bir karma işlevi |
| Spend-only | Fonların çıkabildiği ancak giremediği bir havuz |

## SSS

İnsanlar birleşik adresime hâlâ ödeme yapabilir mi? Evet. Alıcılar Orchard protokolüne aittir; bu nedenle NU6.3 sürümünü destekleyen bir cüzdan, Orchard alıcınıza yönelik ödemeyi Ironwood havuzuna gönderir ve cüzdanınız bunu aynı gelen görüntüleme anahtarıyla bulur. Cüzdanınızı güncel tutun.

Fonlar Orchard havuzundan çıkarken gizlilik etkilenir mi? Orchard havuzundan yapılan her hareket, fonlar nereye giderse gitsin tutarı zincir üstünde gösterir. Turnikenin saydığı tutar bu herkese açık tutardır. [ZIP 318](https://zips.z.cash/zip-0318) yönergelerini izleyen cüzdanlar, geçişi sabit kupürlü note'lara böler ve bunları ayrı işlemlerle zaman içinde gönderir; böylece toplam bakiyenin fark edilmesi zorlaşır. Gönderen ve alıcı gizli kalır. [Turnike](../zcash-tech/the-turnstile) ve [Görüntüleme Anahtarları](../zcash-tech/viewing-keys) bölümlerine bakın.

Orchard neden güvene dayalı kurulum gerektirmez? Sapling tarafından kullanılan Groth16, yapılandırılmış bir referans dizgesi gerektirir: içinde gizli bir sır bulunan bir parametre kümesi. Bu sır, bir tören sırasında yok edilmelidir. Halo 2 böyle bir dizge kullanmadığından bu tür bir sır da yoktur.

Orchard ile Halo 2 aynı şey midir? Hayır. Orchard, note'ları, anahtarları, adresleri ve bunların harcanma kurallarını içeren korumalı protokoldür. Halo 2, Orchard'nin bir işlemin bu kurallara uyduğunu göstermek için kullandığı kanıtlama sistemidir.

Orchard, Sapling'ün yerini aldı mı? Tamamen değil. Sapling, çalışmaya devam eden ve hâlâ fon kabul eden ayrı bir havuzdur. ZIP 224, cüzdanlardan kullanıcılarının fonlarını Orchard içine taşımalarını istedi; NU6.3 sürümünden bu yana bu rol Ironwood'a aittir.

## Anlayıp anlamadığınızı sınayın

Bir blok gezgini, Orchard demetinde dört eylem bulunan bir işlem gösteriyor. Gönderen dört kişiye mi ödeme yaptı?

<details>
<summary>Yanıt</summary>

Şart değil. Her eylem, sahte olabilecek bir harcamayı sahte olabilecek bir çıktıyla eşleştirir ve cüzdanlar demetleri sahte note'larla doldurur. Dört eylem, geri kalanı dolgu olan tek bir ödeme ve para üstü olabilir. Tek bir Halo 2 kanıtı dört eylemin tümünü kapsar; tutarlar ve alıcılar şifreli kalır.
</details>

### Kaynaklar

- [ZIP 224: Orchard Korumalı Protokol](https://zips.z.cash/zip-0224)
- [ZIP 225: 5. Sürüm İşlem Biçimi](https://zips.z.cash/zip-0225)
- [ZIP 316: Birleşik Adresler ve Birleşik Görüntüleme Anahtarları](https://zips.z.cash/zip-0316)
- [ZIP 32: Korumalı Hiyerarşik Deterministik Cüzdanlar](https://zips.z.cash/zip-0032)
- [ZIP 229: 6. Sürüm İşlem Biçimi](https://zips.z.cash/zip-0229); “Orchard protokolü”, “Orchard havuzu” ve “Ironwood havuzu” terimlerini tanımlar
- [ZIP 2006: Orchard Havuzuna Transferlerin Kısıtlanması](https://zips.z.cash/zip-2006)
- [ZIP 326: NU6.3'ün Cüzdanlar Açısından Sonuçları](https://zips.z.cash/zip-0326)
- [Zcash Protokol Belirtimi](https://zips.z.cash/protocol/protocol.pdf)
- [Orchard Kitabı (tasarım notları)](https://zcash.github.io/orchard/)
- [Halo 2 Kitabı](https://zcash.github.io/halo2/)

### Ayrıca bkz.

- [Korumalı Havuzlar](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [Turnike](../zcash-tech/the-turnstile)
- [Görüntüleme Anahtarları](../zcash-tech/viewing-keys)
- [Zcash Adresleri Görselleştirme](../guides/visualizing-zcash-addresses)

---

## İlgili Sayfalar

- [Sapling](./Sapling.md) — korumalı protokol Orchard örnek alınarak modellendi
- [NU5](./NU5.md) — Orchard'ü etkinleştiren yükseltme
- [Halo](./Halo.md) — Orchard kanıtlarının arkasındaki kanıtlama sistemi
- [Ironwood](./Ironwood.md) — artık Orchard protokolünü çalıştıran havuz
- [Korumalı Ödemeleri Tespit Etme](./Detecting_Shielded_Payments.md) — deneme amaçlı şifre çözme ve çeşitlendirilmiş adreslerin uygulamadaki kullanımı
