<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling, 29 Ekim 2018 saat 02:15 UTC'de Zcash ana ağında 419.200. blokta kullanıma sunuldu.

> **Tarihsel kayıt.** Bu sayfa, Sapling'in 29 Ekim 2018'de etkinleştirildiği zamanki hâlini açıklar. Daha sonraki ağ yükseltmeleri bu kuralları değiştirmiş olabilir. Güncel durum için [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfasına bakın.

Sapling, Zcash'in ikinci yıl dönümünde etkinleştirilen ikinci büyük Zcash ağ yükseltmesiydi. Korumalı (shielded) işlemlerin nasıl oluşturulduğunu baştan düzenleyen bir konsensüs hard fork'uydu. Dağıtım, ZIP 205 ile; yeni işlem imzası kuralları ise ZIP 243 ile tanımlanır. Her ikisi de ağ yükseltme mekanizmasını açıklayan ZIP 200 üzerine kuruludur. Tüm ayrıntılar Zcash Protokol Belirtimi'nde yer alır. Yükseltmeyi Electric Coin Company geliştirdi ve destekleyen ilk sürüm olan zcashd 2.0.0'ı Ağustos 2018'de yayımladı. Zincir üstünde, ağ Sapling kurallarını konsensüs dal kimliğiyle tanımlar.

## Genel bakış

| | |
|---|---|
| **Etkinleştirilme** | Ana ağda 419.200. blok, 29 Ekim 2018 saat 02:15 UTC |
| **Diğer adı** | Ağ Yükseltmesi 2, Zcash'in ikinci ağ yükseltmesi |
| **Dağıtımı yapan** | [ZIP 205](https://zips.z.cash/zip-0205), işlem imzaları için [ZIP 243](https://zips.z.cash/zip-0243); zcashd 2.0.0 sürümünde yayımlandı (Ağustos 2018) |
| **Konsensüs dal kimliği** | 76b809bb |
| **Başlıca değişiklikler** | Harcama ve Çıktı devreleri, çeşitlendirilmiş adresler, görüntüleme anahtarları, kanıt oluşturmanın imzalamadan ayrılması |
| **Korumalı işlem başına maliyet** | Electric Coin Company'e göre birkaç saniye ve yaklaşık 40 MB bellek |
| **Güvene dayalı kurulum** | İki aşamalı çok taraflı tören (Powers of Tau, ardından Sapling MPC) |

## Neden önemli?

Sapling öncesinde gerçekten gizli bir ödeme yapmak, bilgisayarınız kanıtı oluşturmak için gigabaytlarca belleği kullanırken dakikalarca beklemek demekti. Bu, çoğu kişi için fazla yavaş ve kaynak tüketiciydi. Bu nedenle birçok kullanıcı, borsa ve mağaza korumalı işlemleri kullanmayıp ZEC'i açıkta gönderiyordu. Sapling, gereken işi birkaç saniyeye ve yaklaşık 40 megabayt belleğe indirdi. Bu tek değişiklik, korumalı ZEC kullanımını sıradan telefonlarda ve donanım cüzdanlarında günlük yaşamda uygulanabilir hâle getirdi.

## Görsel benzetme

Sprout, her mektubu ülkenin bir ucundan diğerine yürüyerek elden taşıyan özel bir kuryeydi: kusursuz biçimde gizli, ama yavaş ve yorucuydu. Sapling aynı kuryeyi hafif bir sırt çantasıyla bisiklete bindirdi: Hâlâ gizliydi, ancak günlük teslimatlar için yeterince hızlıydı. Yeni görüntüleme anahtarları ise bir denetçiye, kuryenin kayıt defterine açık bir pencereden bakma izni vermek gibidir; kargoya ait anahtarları teslim etmeniz gerekmez.


## Neler değişti?

Sapling'in temelinde, korumalı bir işlemi gizli tutan sıfır bilgi (zero-knowledge) kanıtını daha hızlı oluşturma yöntemi yer alır. Özgün Sprout tasarımı, yavaş ve çok bellek tüketen tek bir kanıt oluşturma devresi (JoinSplit devresi) kullanıyordu. Sapling bu devrenin yerine, Zcash Protokol Belirtimi'nde açıklanan, belirli amaçlar için tasarlanmış iki devreyi (Harcama devresi ve Çıktı devresi) koydu. Bunun sonucunda maliyet büyük ölçüde azaldı. Electric Coin Company başına, korumalı bir işlem yalnızca birkaç saniyede ve yaklaşık 40 megabayt bellek kullanılarak oluşturulabilir. Sapling öncesindeki Sprout temel ölçümü çok daha yüksekti; dakikalar ve birkaç gigabayt bellek mertebesindeydi (Sprout tarafındaki rakamlar yaklaşık değerlerdir ve bu sayfada bunlar için kesin bir kaynak verilmemiştir).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Yeni anahtarlar

Sapling ayrıca yeni bir korumalı adres ve anahtar kümesi de tanıttı. Tek bir anahtarla, dışarıdan bakan bir gözlemcinin birbiriyle ilişkilendiremeyeceği, birbirinden ayrı birçok çeşitlendirilmiş ödeme adresi türetilebilir. Sapling görüntüleme anahtarlarını da ekledi: Tam veya gelen görüntüleme anahtarı, bir cüzdanın işlem ayrıntılarını görme yetkisini paylaşmanıza olanak tanır; ancak fonları harcama yetkisini vermez. Bu, denetim ve muhasebe için ya da yalnızca bir ödemenin yapıldığını kanıtlamak için kullanışlıdır.

Bununla bağlantılı bir başka değişiklik de Sapling'in kanıt oluşturma işini işlemi imzalama işinden ayırmasıdır. Sıfır bilgi kanıtını oluşturan aygıtın artık harcama yetkisini elinde tutan aygıtla aynı olması gerekmez. Bu ayrım, donanım cüzdanınızın harcama anahtarınızı yalıtılmış biçimde tutarken daha ağır kanıt oluşturma işini ayrı bir aygıtın yapabilmesini sağlar.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Güvene dayalı kurulum

Sapling'in devreleri, dikkatle oluşturulması gereken bir dizi ortak parametreye dayanır. Bu parametreleri tek bir taraf üretip geriye kalan gizli verileri ("zehirli atık") saklasaydı, bu taraf sahte kanıtlar oluşturabilirdi. Bunu önlemek için parametreler iki aşamalı, çok taraflı bir törenle oluşturuldu. Powers of Tau adı verilen 1. aşama, devrelerden bağımsızdı; başka bir deyişle Sapling'in özel devrelerine bağlı değildi. 2. aşamadaki Sapling MPC ise devreye özeldi. Her aşama, en az bir katılımcı dürüst davrandığı ve zehirli atık verilerini yok ettiği sürece güvenli kalır; dolayısıyla tören ancak tüm katılımcıların iş birliği yapması durumunda başarısız olur.

## Nasıl etkinleştirildi?

Sapling, ağın yükseltme mekanizmasını hazırlayan Haziran 2018 yükseltmesi Overwinter'yi izledi. Electric Coin Company, ana ağ etkinleştirme yüksekliğini Ağustos 2018'de yayımlanan zcashd 2.0.0 sürümünde belirledi. 419.200. blok kazıldığında ağ, Sapling kurallarına geçti. Zincir üstünde bu an, Sapling konsensüs dal kimliğiyle işaretlenir.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Sık yapılan hatalar

- **Korumalı ödemelerin her zaman kullanılabilir olduğunu varsaymak.** Sapling öncesinde kanıt oluşturmak dakikalar ve gigabaytlarca bellek gerektiriyordu. Bu yüzden çoğu kullanıcı, borsa ve mağaza korumalı işlemleri tümüyle kullanmıyordu.
- **Sapling adreslerinin Sprout adresleriyle aynı olduğunu söylemek.** Sapling kendi adres ve anahtar türlerini (çeşitlendirilmiş adresler ve görüntüleme anahtarları da dâhil) tanıttı; Sprout anahtarları Sapling adresleriyle birlikte çalışmaz.
- **Güvene dayalı kurulumu "tek bir şirketin sırrı" sanmak.** Bu, çok taraflı bir törendi: Kanıtlar ancak tüm katılımcıların iş birliği yapması durumunda sahte olarak oluşturulabilirdi.
- **Sapling'in ihracı veya bakiyeleri değiştirdiğini düşünmek.** Yalnızca korumalı işlemlerin oluşturulma biçimini değiştirdi; hiçbir ZEC tutarı etkilenmedi.
- **Kanıt oluşturma ve imzalama işlemlerinin aynı aygıtta yapılması gerektiğini varsaymak.** Sapling'in sağladığı ayrım, donanım cüzdanlarının harcama anahtarlarını yalıtılmış biçimde tutarken başka bir aygıtın kanıt oluşturmasına olanak tanır.


## Sonraki gelişmeler

Daha sonraki iki yükseltme, Sapling çevresindeki korumalı havuzları değiştirdi:

- **Canopy (18 Kasım 2020)**, eski Sprout havuzuna yeni değerlerin girmesini durdurdu. Bkz. [Canopy](/zcash-tech/canopy).
- **NU5 (31 Mayıs 2022)**, güvene dayalı kurulum gerektirmeyen Orchard havuzunu ve Sapling ile Orchard alıcılarını birlikte tutabilen Birleşik Adresleri ekledi. Bkz. [NU5](/zcash-tech/nu5).

[Halo](/zcash-tech/halo) sayfasında, Orchard'in ardındaki kanıt sistemi açıklanır.

## Terimler sözlüğü

| Terim | Sade dille anlamı |
|---|---|
| Korumalı işlem | Göndereni, alıcıyı ve tutarı gizleyen özel bir Zcash işlemidir. |
| Sprout | Zcash'in kullanıma sunduğu özgün korumalı protokoldür; Sapling'den daha yavaş ve kaynak tüketicidir. |
| Harcama ve Çıktı devreleri | Sprout'in tek JoinSplit devresinin yerini alan, yeni iki Sapling kanıt oluşturma devresidir. |
| Çeşitlendirilmiş adres | Tek bir anahtardan türetebileceğiniz, birbiriyle ilişkilendirilemeyen çok sayıdaki ödeme adresinden biridir. |
| Viewing Key | Birinin, fonları harcayamadan cüzdan işlemlerini görmesini sağlayan anahtardır. |
| Konsensüs dal kimliği | Bir işlemin hangi yükseltmenin kurallarına uyduğunu ağa bildiren kısa bir koddur. |

## Sık sorulan sorular

<FaqItem q="Sapling, sahip olduğum ZEC miktarını değiştirdi mi?">

Hayır. Sapling, korumalı işlemlerin oluşturulma biçimini değiştirdi; hiç kimsenin sahip olduğu ZEC miktarını veya toplam arzı değiştirmedi. Bakiyeniz etkilenmedi.

</FaqItem>

<FaqItem q="Sapling sonrasında ZEC gizli kalmaya devam ediyor mu?">

Evet, üstelik kullanımı daha kolay. Sapling, korumalı işlemlerin güçlü gizliliğini korurken bunları gerçekten kullanılabilecek kadar hızlı ve ucuz hâle getirdi. Korumalı fonlar aynı şekilde gizli kalır.

</FaqItem>

<FaqItem q="Herhangi bir şey yapmam gerekiyor mu?">

Hayır, bir varlık sahibi olarak sizin herhangi bir işlem yapmanız gerekmez. Sapling, cüzdan ve düğüm yazılımlarının benimsediği bir ağ yükseltmesiydi. Modern cüzdanlar Sapling adreslerini zaten destekliyor.

</FaqItem>

<FaqItem q="Sprout ile Sapling arasındaki fark nedir?">

Sprout ilk korumalı protokoldü ve yavaş, çok bellek tüketen tek bir kanıt oluşturma devresi kullanıyordu. Sapling bunun yerine daha hızlı Harcama ve Çıktı devrelerini getirdi; görüntüleme anahtarları ve çeşitlendirilmiş adresler ekledi; korumalı işlemleri telefonlarda ve donanım cüzdanlarında kullanılabilecek kadar hafif hâle getirdi.

</FaqItem>

<FaqItem q="Bazı kaynaklarda neden 28 Ekim, bazılarındaysa 29 Ekim yazıyor?">

Etkinleştirme yüksekliği, önceden 28 Ekim 2018'i hedefleyecek şekilde belirlendi. Değişikliği fiilen tetikleyen 419.200. blok, UTC'ye göre 29 Ekim'in ilk saatlerinde kazıldı. Birçok yerel saat diliminde tarih hâlâ 28 Ekim'di. Her iki durumda da söz konusu olan aynı blok ve aynı andır.

</FaqItem>

<FaqItem q="Görüntüleme anahtarı nedir?">

Görüntüleme anahtarı, korumalı bir cüzdana okuma erişimini paylaşmanızı sağlar. Tam veya gelen görüntüleme anahtarına sahip biri cüzdanın işlem ayrıntılarını görebilir, ancak fonlarını harcayamaz. Daha fazla bilgi için [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) sayfasına bakın.

</FaqItem>

## Anladıklarınızı sınayın

**Sprout döneminde neden bu kadar çok kişi korumalı işlemlerden kaçınıyordu ve Sapling bu sorunu nasıl çözdü?**

Sprout döneminde korumalı bir işlem oluşturmak dakikalar sürüyor ve gigabaytlarca bellek kullanıyordu. Bu nedenle çoğu kullanıcı, borsa ve mağaza için fazla yavaş ve kaynak tüketiciydi. Sapling, gereken işi birkaç saniyeye ve yaklaşık 40 megabayta indiren daha hızlı Harcama ve Çıktı devrelerini kullanıma sundu. Böylece korumalı işlemler sıradan telefonlarda ve donanım cüzdanlarında kullanılabilir hâle geldi.

## Kaynaklar

- - [ZIP 205: Sapling Ağ Yükseltmesinin Dağıtımı](https://zips.z.cash/zip-0205)
- - [ZIP 243: Sapling](https://zips.z.cash/zip-0243) için İşlem İmzası Doğrulaması
- - [Zcash Sapling yükseltme sayfası](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Sapling duyurusu](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Sapling MPC duyurusu](https://electriccoin.co/blog/sapling-mpc/)

## Ayrıca bakınız

- - [Korumalı Havuzlar](/using-zcash/shielded-pools)
- - [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Ağ Yükseltmeleri](/start-here/network-upgrades)
- - [Cüzdanlar](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## İlgili sayfalar

- [Görüntüleme Anahtarları](./Viewing_Keys.md) — Sapling'in kullanıma sunduğu denetim paylaşımı özelliği
- [Sprout](./Sprout.md) — Sapling'in yerini aldığı özgün korumalı protokol
- [Blossom](./Blossom.md) — serideki sonraki yükseltme (blok zamanlaması, kriptografi değil)
- [zk_SNARKS](./zk_SNARKS.md) — devrelerin ardındaki sıfır bilgi teknolojisi

---

Seri: [Ağ Yükseltmeleri dizini](/start-here/network-upgrades) · Önceki: [Overwinter](/zcash-tech/overwinter) · Sonraki: [Blossom](/zcash-tech/blossom)
