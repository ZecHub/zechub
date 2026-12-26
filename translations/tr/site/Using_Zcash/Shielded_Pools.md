<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Değer Havuzları 

## Kısaca

- Zcash’ın **beş değer havuzu** vardır: Şeffaf, Sprout, Sapling, Orchard ve Ironwood.
- **Ironwood**, en yeni korumalı havuzdur. 28 Temmuz 2026’da 3.428.143. blokta NU6.3 ile etkinleştirildi ve yeni korumalı değer bu havuza gider.
- **Orchard** yalnızca harcama içindir: Bu havuza yeni değer giremez, mevcut fonlar harcanabilir ve Ironwood’e taşınabilir.
- **Sapling** (`zs` ile başlayan adresler) hâlâ kabul edilir ve geniş ölçüde desteklenir.
- **Sprout**, 2016’dan kalma özgün korumalı havuzdur. Daha yeni cüzdanlar Sapling ve Ironwood üzerine odaklanır.
- **Şeffaf** adresler (`t...`) Bitcoin gibi çalışır: Her şey herkese açıktır.
- Havuzlar arasında değer taşımak herkese açıktır ve turnike tarafından sayılır. En gizli ödemeler korumalı bir havuzun içinde kalır.

## Değer havuzu nedir?

Zcash, fonları **değer havuzları** adı verilen ayrı muhasebe sistemlerinde tutar. Her havuzun kendine özgü kriptografik kuralları ve gizlilik özellikleri vardır. Protokol her havuzdaki değer miktarını izler ve havuzlar arasındaki her hareketi denetler; böylece bir havuzdaki hata başka bir havuzda coin oluşturamaz.

| Havuz | Gizlilik | Notlar |
| --- | --- | --- |
| Şeffaf | Yok | Bitcoin gibi herkese açıktır. Adresler `t` ile başlar. |
| Sprout | Korumalı | 28 Ekim 2016’da kullanıma sunulan özgün havuz. |
| Sapling | Korumalı | 28 Ekim 2018’de tanıtıldı. Adresler `zs` ile başlar. |
| Orchard | Korumalı | 31 Mayıs 2022’de NU5 ile etkinleştirildi. Ironwood sonrasında yalnızca harcama içindir. |
| Ironwood | Korumalı | 28 Temmuz 2026’da NU6.3 ile etkinleştirildi. Yeni korumalı değer bu havuza gider. |

Bir havuzu nadiren kendiniz seçersiniz. **Birleşik adres** (`u1...`) birden fazla alıcıyı bir araya getirir ve cüzdanınız her ödeme için doğru havuzu seçer.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Şekil 1: 29 Ekim 2025’e kadar olan üç korumalı havuz (Sprout, Sapling ve Orchard); Ironwood etkinleştirilmeden önce

## Havuzlar

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood, NU6.3 ağ yükseltmesinin bir parçası olarak 28 Temmuz 2026’da 3.428.143. blokta etkinleştirildi.

Bu havuz, Mayıs 2026’da Orchard’ın kanıtlama sisteminde bir güvenlik açığı bulunması nedeniyle oluşturuldu. Açığın istismar edildiğine dair bir kanıt yok, ancak bu kusur, kanıtların tek başına korumalı arzın sağlam olduğunu gösterememesi anlamına geliyordu. Ağ, mevcut sistemi yamamak yerine düzeltilmiş bir devreye sahip yeni bir havuz oluşturdu ve değeri, her coini herkese açık biçimde sayan bir turnike üzerinden taşıdı. Bu muhasebe, korumalı arzın tamamının karşılığının bulunduğu garantisini yeniden sağlar.

Ironwood, Orchard’ın Action modelini ve Halo 2 kanıtlarını yeniden kullanır; bu nedenle günlük kullanımda aynı şekilde çalışır. İki yenilik vardır:

- İşlemler v6 biçimini kullanır.
- Ironwood notları [ZIP 2005](https://zips.z.cash/zip-2005) kapsamında **kuantumla kurtarılabilir**: Gelecekteki bir kuantum bilgisayarı günümüzün kriptografisini kırarsa bir coinin zincir üstündeki kaydı kurtarılabilir durumda kalır. Bu bir kurtarma yoludur, kuantum direnci sağlamaz ve eski havuzlar için geçerli değildir.

Yeni bir adrese ihtiyacınız yok. Yükseltmenin kendisi için bkz. [Ironwood](/zcash-tech/ironwood).

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Şekil 2: 29 Ekim 2025’e kadar olan Orchard havuzu; Ironwood etkinleştirilmeden önce

Orchard, 31 Mayıs 2022’de NU5 ağ yükseltmesiyle etkinleştirildi. Güvene dayalı kurulum gerektirmeyen bir [korumalı protokol](/zcash-tech/orchard) sundu; ayrı korumalı girdiler ve çıktılar yerine **Actions** kullanıyordu ve birleşik adreslerin kullandığı başlıca havuz haline geldi.

Ironwood etkinleştirildiğinden beri **Orchard yalnızca harcama içindir**. Bu havuza yeni değer giremez. Mevcut fonlar hâlâ harcanabilir ve turnike üzerinden Ironwood’e taşınır. Bu taşıma cüzdanlar tarafından gerçekleştirilir ve çoğu cüzdan hızını kontrol etmenize olanak tanır. Orchard’ten çıkan her hareketin miktarı blokzincirde görünür; bu nedenle cüzdanın bu hareketi nasıl bölüp zamanladığı gizlilik açısından önem taşır.

Orchard fonlarınız varsa, bu taşımanın uygulamada ne anlama geldiği için bkz. [Ironwood](/zcash-tech/ironwood).

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Şekil 3: 29 Ekim 2025’e kadar olan Sapling havuzu; Ironwood etkinleştirilmeden önce

[Sapling](https://z.cash/upgrade/sapling), 28 Ekim 2018’de tanıtıldı. Korumalı işlemleri sıradan kullanıma yetecek kadar hızlandırdı; Sprout işlemlerini oluşturmak yavaş ve zahmetliydi.

Sapling’ın getirdikleri:

- Korumalı işlemleri çok daha hızlı oluşturma.
- Harcama anahtarınızı açığa çıkarmadan gelen ve giden hareketleri göstermenizi sağlayan görüntüleme anahtarları.
- Donanım cüzdanlarının korumalı işlemleri imzalamasına olanak tanıyan ayrı anahtarlar.

Sapling adresleri `zs` ile başlar. Orchard’ın yalnızca harcama amaçlı olması Sapling’i etkilemez: Bu havuz hâlâ fon kabul eder ve korumalı cüzdanlar tarafından desteklenir.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Şekil 4: 29 Ekim 2025’e kadar olan Sprout havuzu; Ironwood etkinleştirilmeden önce

Sprout, ilk açık ve izin gerektirmeyen sıfır bilgi gizlilik protokolüydü. 28 Ekim 2016’da kullanıma sunuldu ve adresleri `zc` ile başlar. Adı, yazılımın henüz genç ve gelişmekte olduğunu vurguluyordu.

Sprout, ilk ZEC’ın nasıl dağıtıldığını şekillendiren [yavaş başlangıç madenciliği döneminde](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) kullanılan havuzdu.

Korumalı kullanım arttıkça Sprout’ın yavaş olduğu, gizlilik ve ölçeklendirme açısından sınırlı kaldığı görüldü; bu da Sapling yükseltmesine yol açtı. Hâlâ Sprout fonlarınız varsa, bunları destekleyen bir cüzdanla daha yeni bir havuza taşıyın.

<h3 id="transparent" class="text-3xl font-bold my-4">Şeffaf</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Şekil 5: 29 Ekim 2025’e kadar olan Şeffaf havuz; Ironwood etkinleştirilmeden önce

Şeffaf havuz gizli değildir. Adresleri `t` ile başlar ve işlemler Bitcoin’inkiler gibi çalışır: Çoklu imza desteği, herkese açık adresler ve gönderen, alıcı ve miktar bilgilerinin tümü blokzincirde görünür.

Merkezi borsaların çoğu ZEC yatırma ve çekme işlemleri için şeffaf adresler kullanır; bu nedenle bu adreslerden birine dokunan ödeme o tarafta herkese açık olur. Korumalı işlemleri oluşturmak, şeffaf işlemlere kıyasla daha fazla hesaplama gerektirir; bu yüzden bazı hizmetler hâlâ şeffaf adresleri tercih eder.

## Havuzlar arasında değer taşıma

| Taşıma | Adı | Gizlilik |
| --- | --- | --- |
| Korumalıdan korumalıya | z’den z’ye | En gizlisi. Gönderen, alıcı ve miktar gizli kalır. |
| Korumalıdan şeffafa | Korumasızlaştırma | Miktar ve şeffaf alıcı zincir üstünde görünür. |
| Şeffaftan korumalıya | Korumalılaştırma | Şeffaf taraf da taşınan miktar da görünür. |
| Şeffaftan şeffafa | t’den t’ye | Tamamen herkese açıktır. |

Güçlü gizlilik için fonlarınızı korumalı bir havuzda tutun ve mümkün olduğunda korumalıdan korumalıya gönderin.

## Orchard’ten Ironwood’e

Orchard yeni yatırımlara kapatılmıştır ve burada zaten bulunan değer turnike üzerinden Ironwood’e taşınır. Toplamları [ironwood.live](https://ironwood.live/) adresinden takip edebilirsiniz.

Bu sizin için şu anlama gelir:

1. **Yeni korumalı hareketler** otomatik olarak Ironwood’e gider. Yapmanız gereken bir şey yok.
2. **Mevcut Orchard fonlarının** taşınması gerekir. Ironwood’i destekleyen cüzdanlar bunu sizin için genellikle aşamalar halinde yapar.
3. **Sapling etkilenmez.** Yalnızca Orchard kapatılmıştır.
4. **Turnike her geçişi sayar** ve böylece yol boyunca hiçbir coinin uydurulmadığını gösterir.

> **Gizlilikle ilgili bir uyarı.** Turnike, havuzlar arasında taşınan *miktarı* ve blok yüksekliğini herkese açıklar. Gönderen ve alıcı gizli kalır, ancak ayırt edici bir miktar sizinle ilişkilendirilebilir. Bu nedenle cüzdanlar, bakiyeyi tanınabilir tek bir tutar halinde taşımak yerine standart tutarlarla aşamalar halinde taşır. Hızı cüzdanınızın belirlemesine izin verin; taşıdığınız miktarların IP adresinizle ilişkilendirilmemesi için Tor veya VPN kullanmayı değerlendirin.

Muhasebenin nasıl işlediği için bkz. [The Turnstile](/zcash-tech/the-turnstile).

## Yaygın hatalar

- **Bir t adresinden başka bir t adresine gönderim yapmak.** Tamamen herkese açıktır. Önce fonları korumalı hale getirin.
- **Orchard’ın hâlâ fon kabul ettiğini varsaymak.** 28 Temmuz 2026’dan beri yalnızca harcama içindir. Değer bu havuzdan çıkabilir, ancak yeni değer giremez.
- **Sapling ile birleşik adresleri karıştırmak.** Sapling adresleri `zs` ile başlar. Birleşik adresler `u1` ile başlar ve birden fazla alıcıyı bir araya getirir; dolayısıyla ödemenizin hangi havuza gideceği, adresin hangi alıcıları içerdiğine bağlıdır.
- **Fonları Sprout’te bırakmak.** Bunları daha yeni bir havuza taşıyın.
- **Taşımanın görünmez olacağını beklemek.** Gönderen ve alıcı görünmese de turnikeden geçen miktar herkese açıktır.
- **Korumalılaştırmanın tamamen gizli olduğunu varsaymak.** Korumalı hale getirme işlemi zincir üstünde görünür. Sonrasında korumalı havuzun içinde olanlar görünmez.

## İlgili sayfalar

- [Ironwood](/zcash-tech/ironwood): En yeni havuzu oluşturan yükseltme
- [The Turnstile](/zcash-tech/the-turnstile): Havuzlar arasında taşınan değerin nasıl denetlendiği
- [Wallets](/using-zcash/wallets): Hangi cüzdanların hangi havuzları desteklediği
- [Transactions](/using-zcash/transactions): Korumalı işlemlerin nasıl gönderileceği
- [Buying ZEC](/using-zcash/buying-zec): Havuzlarda kullanmadan önce ZEC edinme
- [zk-SNARKs](/zcash-tech/zk-snarks): Korumalı havuzların ardındaki kriptografi
- [Zcash Temelleri](/start-here/what-is-zec-and-zcash): Zcash gizliliği hakkında arka plan
