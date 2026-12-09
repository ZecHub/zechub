# Zero to Zero Knowledge: CryptoNote Protokolü

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote, özel dijital nakit için tasarlanmış bir protokoldür. Ödemeyi kimin gönderdiğini, kimin aldığını ve sonraki sürümlerde gönderilen miktarı gizler. Monero ve gizlilik odaklı diğer birçok kripto paranın temelindeki tasarımdır ve gizliliği Zcash'den farklı bir yolla sağlar. Bu sayfada başlıca fikirler ve bunların nasıl karşılaştırıldığı ele alınmaktadır.

## Arka plan

CryptoNote teknik dokümanı, 2013'te “Nicolas van Saberhagen” takma adıyla yayımlandı. Bytecoin, bu protokolü kullanan ilk kripto para birimiydi. Monero (XMR), protokolü temel alan en bilinen projedir; Aeon ve başka projeler de protokolü kullandı.

## CryptoNote ne sağlar

| Özellik | İşlevi |
|---|---|
| İzlenemeyen, ilişkilendirilemeyen işlemler | Halka imzaları (ring signatures) göndereni gizler; tek kullanımlık gizli adresler (stealth addresses) alıcıyı gizler |
| Eşitlikçi iş kanıtı (proof of work) | CPU'ların ve GPU'ların ASIC'lerle rekabet edebilmesini amaçlayan, belleğe yoğun (memory-hard) madencilik algoritması |
| Dinamik emisyon | Blok ödülü, kademeli olarak yarılanmak yerine düzenli biçimde azalır |

## Göndereni gizleme: Halka imzaları

Bir halka imzası, bir işlemin bir anahtar grubundaki üyelerden biri tarafından imzalandığını kanıtlar ancak hangisi olduğunu açıklamaz. Harcama yaptığınızda gerçek çıktınız, blokzincirden alınan birkaç şaşırtma çıktısıyla karıştırılır. Gözlemci halkanın tamamını görür ancak hangi üyenin gerçek olduğunu anlayamaz.

İki ayrıntı önemlidir:

- **Anahtar görüntüleri.** Harcanan her çıktı, benzersiz bir anahtar görüntüsü üretir. Ağ, aynı anahtar görüntüsünün yeniden kullanılmasını reddederek harcama yapanı belirlemeden çift harcamayı önler.
- **Halka boyutu.** Şaşırtma çıktılarının sayısı bir protokol parametresidir. Daha büyük bir halka, olası gönderenler kümesini genişletir ancak her işlemi büyütür. Monero, gerçek çıktı ve 15 şaşırtma çıktısından oluşan, 16 üyeli sabit bir halka kullanır.

## Miktarı gizleme: Ring CT

Özgün protokol göndereni gizliyor, ancak miktarları açık bırakıyordu; bu nedenle şaşırtma çıktılarının aynı miktara sahip olması gerekiyordu. Gizli İşlemler (Ring CT) bu açığı kapattı:

- Miktarların yerini **Pedersen kriptografik taahhütleri (commitments)** alır. Kriptografik taahhüt, değeri gizler ancak toplanıp karşılaştırılabilir; böylece ağ, girdilerin çıktılara eşit olduğunu doğrulayabilir.
- Bir **aralık kanıtı (range proof)**, kriptografik taahhüt altına alınan her miktarın geçerli bir aralıkta olduğunu gösterir; böylece hiç kimse negatif bir sayıyı kriptografik taahhüt altına alarak değer oluşturamaz. Monero, bunun için Bulletproofs+ aralık kanıtlarını kullanır.
- **Gizli adresler**, alıcıya her ödeme için yeni ve tek kullanımlık bir adres sağlar; böylece çıktılar herkese açık bir adresle ilişkilendirilemez.

## Eşitlikçi iş kanıtı

CryptoNote'ın özgün madencilik algoritması CryptoNight, belleğe yoğun çalışan bir algoritmadır: Büyük bir karalama alanını sözde rastgele verilerle doldurur, bu alanda birçok okuma ve yazma işlemi gerçekleştirir ve sonucu özetler. Amaç, özelleşmiş ASIC donanımının avantajını azaltmaktı. Uygulamada, CryptoNight için ASIC'ler ortaya çıktı ve Monero daha sonra farklı bir algoritmaya, RandomX'e (2019) geçti.

## Dinamik emisyon

Bitcoin, blok ödülünü sabit aralıklarla yarıya indirir. CryptoNote ise ödülü düzenli biçimde azaltır; böylece kademeler yerine sürekli bir emisyon eğrisi oluşur. Monero daha sonra, madencilere sürekli ödeme yapılmasını sağlamak için süresiz olarak devam eden, blok başına küçük ve sabit bir ödül olan **kuyruk emisyonunu (tail emission)** ekledi. Zcash farklı bir takvimi izler: 21 milyon ZEC ile sınırlandırılmış sabit bir arz ve yarılanmalar.

## Monero nereye gidiyor: FCMP++

Halka imzalarının bilinen bir sınırı vardır: Gizleme kümesi yalnızca halkadan ibarettir ve şaşırtma çıktılarının nasıl seçildiğine bağlıdır. Monero yol haritasında, üzerinde çalışılan bir özellik olarak **FCMP++** (Tam Zincir Üyelik Kanıtları) yer alır. Bu özellik, halka imzalarının yerini, harcanan bir çıktının Zincir üzerindeki tüm çıktılardan biri olduğunu kanıtlayan bir sıfır bilgi kanıtına (zero-knowledge proof) bırakır. Böylece Monero'ın tasarımı, Zcash'in zaten kullandığı korumalı havuz modeline (shielded-pool model) yaklaşır. Durumunu öğrenmek için [Monero yol haritasını](https://www.getmonero.org/resources/roadmap/) takip edin; test ağları mevcut olsa da bu özellik ana ağda etkinleştirilene kadar yukarıda açıklanan protokolün bir parçası değildir.

## Zcash ile karşılaştırması

| | CryptoNote (Monero) | Zcash korumalı havuzları |
|---|---|---|
| Gönderen gizliliği | Bir şaşırtma çıktıları kümesi üzerinde halka imzası | Sıfır bilgi kanıtı; şaşırtma çıktısı yok |
| Gizleme kümesinin boyutu | Her işlem için seçilen sabit boyutlu bir halka (16) | Korumalı havuzdaki her note |
| Miktarlar | Pedersen kriptografik taahhütleri ve aralık kanıtlarıyla gizlenir | Korumalı note içinde gizlenir |
| Kriptografik temel | Halka imzaları, kriptografik taahhütler | zk-SNARKs (Orchard, güvene dayalı kurulum olmadan Halo 2'yi kullanır) |
| Gizlilik | Her işlemde varsayılan olarak vardır | İsteğe bağlıdır: Hem şeffaf hem de korumalı işlemler mevcuttur |

Temel fark, gizleme kümesidir. Halka tabanlı bir tasarımda gizlilik, şaşırtma çıktılarının nasıl seçildiğine ve halkanın ne kadar büyük olduğuna bağlıdır. Sıfır bilgi tabanlı bir tasarımda, korumalı bir harcama havuzdaki tüm note'lar arasında ayırt edilemez. Diğer taraftaki ödünleşimler, zk-SNARKs'ın daha yeni ve karmaşık bir kriptografik yığın olması ve Zcash kullanıcılarının korumalı adresleri kullanmayı seçmesinin gerekmesidir.

## Ek okumalar

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Serinin tamamı
- [Korumalı havuzlar](/using-zcash/shielded-pools): Zcash havuzlarının nasıl çalıştığı
- [Monero teknik özellikleri](https://docs.getmonero.org/technical-specs/): Bu karşılaştırmanın Monero tarafı

*X'te ZecHub tarafından paylaşılan Zero to Zero Knowledge ileti dizisi temel alınmıştır: https://x.com/ZecHub/status/1636473585781948416*
