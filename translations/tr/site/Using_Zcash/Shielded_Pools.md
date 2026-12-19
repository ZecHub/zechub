<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Değer Havuzları 

## Özet

- Zcash **beş değer havuzuna** sahiptir: Şeffaf, Sprout, Sapling, Orchard ve Ironwood.
- **Ironwood**, en yeni korumalı havuzdur. NU6.3 ile 28 Temmuz 2026'da 3.428.143 numaralı blokta etkinleştirildi ve yeni korumalı değerler bu havuza gider.
- **Orchard** yalnızca harcama içindir: Bu havuza yeni değer giremez ve hâlihazırda burada bulunan fonlar harcanıp Ironwood havuzuna taşınabilir.
- **Sapling** (`zs` ile başlayan adresler) hâlâ kabul edilir ve yaygın biçimde desteklenir.
- **Sprout**, 2016'daki ilk korumalı havuzdur. Daha yeni cüzdanlar Sapling ve Ironwood havuzlarına odaklanır.
- **Şeffaf** adresler (`t...`), Bitcoin'deki gibi çalışır: Her şey herkese açıktır.
- Havuzlar arasında değer taşımak herkese açıktır ve turnike tarafından sayılır. En gizli ödemeler korumalı bir havuzun içinde kalır.

## Değer havuzu nedir?

Zcash, fonları **değer havuzları (value pools)** adı verilen ayrı muhasebe sistemlerinde tutar. Her havuzun kendine özgü kriptografik kuralları ve gizlilik özellikleri vardır. Protokol, her havuzdaki değer miktarını izler ve havuzlar arasındaki her hareketi denetler. Böylece bir havuzdaki hata başka bir havuzda coin oluşturamaz.

| Havuz | Gizlilik | Notlar |
| --- | --- | --- |
| Şeffaf | Yok | Bitcoin gibi herkese açıktır. Adresler `t` ile başlar. |
| Sprout | Korumalı | İlk havuzdur; 28 Ekim 2016'da kullanıma açılmıştır. |
| Sapling | Korumalı | 28 Ekim 2018'de kullanıma sunulmuştur. Adresler `zs` ile başlar. |
| Orchard | Korumalı | NU5 ile 31 Mayıs 2022'de etkinleştirilmiştir. Ironwood sonrasında yalnızca harcama içindir. |
| Ironwood | Korumalı | NU6.3 ile 28 Temmuz 2026'da etkinleştirilmiştir. Yeni korumalı değerler bu havuza gider. |

Genellikle havuzu kendiniz seçmezsiniz. **Birleşik adres (unified address)** (`u1...`), birkaç alıcıyı tek bir adreste bir araya getirir; cüzdanınız her ödeme için uygun havuzu seçer.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Şekil 1: Ironwood etkinleştirilmeden önce, 29 Ekim 2025'e kadarki üç korumalı havuz (Sprout, Sapling ve Orchard)

## Havuzlar

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood, NU6.3 ağ yükseltmesinin bir parçası olarak 28 Temmuz 2026'da 3.428.143 numaralı blokta etkinleştirildi.

Bu havuz, Mayıs 2026'da Orchard'ın kanıt üretme sisteminde bir güvenlik açığı bulunması nedeniyle oluşturuldu. Bu açığın kullanıldığına dair hiçbir kanıt yoktur; ancak kusur, korumalı arzın sağlam olduğunu yalnızca kanıtların gösteremeyeceği anlamına geliyordu. Ağ, mevcut havuzda yama yapmak yerine düzeltilmiş bir devreye sahip yeni bir havuz oluşturdu ve değeri, her coini herkese açık şekilde sayan bir turnike üzerinden taşıdı. Bu muhasebe, korumalı arzın tamamının karşılığının bulunduğu garantisini yeniden sağlar.

Ironwood, Orchard'ın Action modelini ve Halo 2 kanıtlarını yeniden kullanır; bu nedenle günlük kullanımda aynı şekilde çalışır. İki yenilik vardır:

- İşlemlerde v6 biçimi kullanılır.
- Ironwood notları, [ZIP 2005](https://zips.z.cash/zip-2005) kapsamında **kuantumla kurtarılabilir**: Gelecekteki bir kuantum bilgisayar günümüzün kriptografisini kırsa bile bir coinin zincir üstü kaydı kurtarılabilir durumda kalır. Bu, kurtarma olanağıdır; kuantum direnci değildir ve daha eski havuzlar için geçerli değildir.

Yeni bir adrese ihtiyacınız yoktur. Yükseltmenin kendisi hakkında bilgi edinmek için [Ironwood](/zcash-tech/ironwood) sayfasına bakın.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Şekil 2: Ironwood etkinleştirilmeden önce, 29 Ekim 2025'e kadarki Orchard havuzu

Orchard, NU5 ağ yükseltmesiyle 31 Mayıs 2022'de etkinleştirildi. Güvene dayalı kurulum gerektirmeyen, ayrı korumalı girdiler ve çıktılar yerine **Actions** temelli bir korumalı protokol sundu ve birleşik adreslerin kullandığı ana havuz hâline geldi.

Ironwood etkinleştirildiğinden beri **Orchard yalnızca harcama içindir**. Bu havuza yeni değer giremez. Hâlihazırda burada bulunan fonlar harcanabilir ve turnike üzerinden Ironwood havuzuna taşınır. Bu taşıma cüzdanlar tarafından gerçekleştirilir ve çoğu cüzdan, taşıma hızını sizin belirlemenize olanak tanır. Orchard havuzundan yapılan her çıkışın tutarı blokzincirde görünür; bu nedenle cüzdanın taşımayı nasıl bölümlere ayırdığı ve zamanladığı gizlilik açısından önemlidir.

Orchard fonlarınız varsa, bu taşımanın pratikte ne anlama geldiğini öğrenmek için [Ironwood](/zcash-tech/ironwood) sayfasına bakın.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Şekil 3: Ironwood etkinleştirilmeden önce, 29 Ekim 2025'e kadarki Sapling havuzu

[Sapling](https://z.cash/upgrade/sapling), 28 Ekim 2018'de kullanıma sunuldu. Korumalı işlemlerin sıradan kullanıma yetecek kadar hızlı gerçekleşmesini sağladı. Sprout işlemlerinin oluşturulması ise yavaş ve zahmetliydi.

Sapling ile gelen yenilikler:

- Korumalı işlemlerin çok daha hızlı oluşturulması.
- Harcama anahtarınızı açığa çıkarmadan gelen ve giden etkinlikleri göstermenizi sağlayan görüntüleme anahtarları.
- Donanım cüzdanlarının korumalı işlemleri imzalamasını sağlayan ayrı anahtarlar.

Sapling adresleri `zs` ile başlar. Sapling, Orchard havuzunun yalnızca harcama için olmasından etkilenmez: Bu havuz fon kabul etmeye devam eder ve korumalı cüzdanlar tarafından desteklenir.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Şekil 4: Ironwood etkinleştirilmeden önce, 29 Ekim 2025'e kadarki Sprout havuzu

Sprout, ilk açık ve izin gerektirmeyen sıfır bilgi gizlilik protokolüydü. 28 Ekim 2016'da kullanıma açıldı ve adresleri `zc` ile başlar. Bu ad, yazılımın henüz genç olduğunu ve gelişmeye devam ettiğini vurguluyordu.

Sprout, ilk ZEC dağıtımını şekillendiren [yavaş başlangıçlı madencilik döneminde](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) kullanılan havuzdu.

Korumalı kullanım arttıkça, Sprout havuzunun yavaş olduğu ve gizlilik ile ölçeklendirme açısından sınırlı kaldığı görüldü; bu da Sapling yükseltmesine yol açtı. Hâlâ Sprout fonlarınız varsa, bunları destekleyen bir cüzdan kullanarak daha yeni bir havuza taşıyın.

<h3 id="transparent" class="text-3xl font-bold my-4">Şeffaf</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Şekil 5: Ironwood etkinleştirilmeden önce, 29 Ekim 2025'e kadarki Şeffaf havuz

Şeffaf havuz gizli değildir. Adresleri `t` ile başlar ve işlemler Bitcoin'deki gibi çalışır: Çoklu imza desteği, herkese açık adresler ve blokzincirde görülebilen tüm gönderenler, alıcılar ve tutarlar.

Birçok merkezi borsa, ZEC yatırma ve çekme işlemleri için şeffaf adresler kullanır. Bu nedenle bu adreslerden birine dokunan ödeme, o tarafta herkese açık olur. Korumalı işlemlerin oluşturulması şeffaf işlemlere göre daha fazla hesaplama gerektirir; bu yüzden bazı hizmetler hâlâ şeffaf adresleri tercih eder.

## Havuzlar arasında değer taşıma

| Taşıma | Adı | Gizlilik |
| --- | --- | --- |
| Korumalıdan korumalıya | z'den z'ye | En gizli yöntemdir. Gönderen, alıcı ve tutar gizli kalır. |
| Korumalıdan şeffafa | Gizlilikten çıkarma | Tutar ve şeffaf alıcı zincir üstünde görünür. |
| Şeffaftan korumalıya | Gizlilik koruması | Şeffaf taraf görünür; taşınan tutar da görünür. |
| Şeffaftan şeffafa | t'den t'ye | Tamamen herkese açıktır. |

Güçlü gizlilik için fonlarınızı korumalı bir havuzda tutun ve mümkün olduğunda korumalıdan korumalıya gönderin.

## Orchard havuzundan Ironwood havuzuna geçiş

Orchard yeni yatırımlara kapatılmıştır ve bu havuzda hâlihazırda bulunan değer turnike üzerinden Ironwood havuzuna taşınır. Toplamları [ironwood.live](https://ironwood.live/) adresinden takip edebilirsiniz.

Bu sizin için şu anlama gelir:

1. **Yeni korumalı etkinlikler** otomatik olarak Ironwood havuzuna gider. Yapmanız gereken bir şey yoktur.
2. **Hâlihazırdaki Orchard fonlarının** taşınması gerekir. Ironwood desteği sunan cüzdanlar bu işlemi sizin için, genellikle aşamalı olarak yapar.
3. **Sapling etkilenmez.** Yalnızca Orchard havuzu kapatılmıştır.
4. **Turnike her geçişi sayar.** Böylece hiçbir coinin yolda icat edilmediği gösterilir.

> **Gizlilikle ilgili bir uyarı.** Turnike, havuzlar arasında taşınan *tutarı* blok yüksekliğiyle birlikte yayımlar. Gönderen ve alıcı gizli kalır; ancak ayırt edici bir tutar sizinle ilişkilendirilebilir. Bu nedenle cüzdanlar, bakiyeyi kolayca tanınabilecek tek bir parça hâlinde taşımak yerine standart tutarları kullanarak aşamalı geçiş yapar. Taşıma hızını cüzdanınızın belirlemesine izin verin ve IP adresinizin taşıdığınız tutarlarla ilişkilendirilmemesi için Tor veya VPN kullanmayı değerlendirin.

Muhasebe işlemlerinin nasıl yürütüldüğünü öğrenmek için [Turnike](/zcash-tech/the-turnstile) sayfasına bakın.

## Sık yapılan hatalar

- **t-adresinden t-adresine gönderim yapmak.** Bu tamamen herkese açıktır. Önce fonlarınızı korumalı havuza taşıyın.
- **Orchard havuzunun hâlâ fon kabul ettiğini varsaymak.** 28 Temmuz 2026'dan beri yalnızca harcama içindir. Değer bu havuzdan çıkabilir, ancak yeni değer giremez.
- **Sapling adresleriyle birleşik adresleri karıştırmak.** Sapling adresleri `zs` ile başlar. Birleşik adresler `u1` ile başlar ve birkaç alıcıyı bir araya getirir. Bu nedenle ödemenizin hangi havuza gideceği, adresin hangi alıcıları içerdiğine bağlıdır.
- **Fonları Sprout havuzunda bırakmak.** Bunları daha yeni bir havuza taşıyın.
- **Taşıma işleminin görünmez olmasını beklemek.** Gönderen ve alıcı görünmese de turnikeden geçen tutar herkese açıktır.
- **Gizlilik korumasının tamamen gizli olduğunu varsaymak.** Gizlilik koruması işlemi zincir üstünde görünür. Korumalı havuzun içinde sonrasında olanlar ise görünmez.

## İlgili sayfalar

- [Ironwood](/zcash-tech/ironwood): En yeni havuzu oluşturan yükseltme
- [Turnike](/zcash-tech/the-turnstile): Havuzlar arasında taşınan değerin nasıl denetlendiği
- [Cüzdanlar](/using-zcash/wallets): Hangi cüzdanların hangi havuzları desteklediği
- [İşlemler](/using-zcash/transactions): Korumalı işlemlerin nasıl gönderileceği
- [ZEC](/using-zcash/buying-zec) satın alma: Havuzlarda kullanmadan önce ZEC edinme
- [zk-SNARKs](/zcash-tech/zk-snarks): Korumalı havuzların ardındaki kriptografi
- [Zcash temelleri](/start-here/what-is-zec-and-zcash): Zcash gizliliği hakkında temel bilgiler
