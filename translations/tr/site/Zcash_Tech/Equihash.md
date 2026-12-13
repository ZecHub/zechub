<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Equihash

> Equihash, Zcash madencilerin blok üretmek için çözdüğü iş kanıtı bulmacasıdır. Zcash, Ekim 2016'da Zincir başlatıldığından beri n = 200 ve k = 9 parametreleriyle bunu kullanıyor.

Öğrenecekleriniz: Bir Equihash madencisinin gerçekte hangi bulmacayı çözdüğünü, çözmenin neden çok fazla bellek gerektirirken kontrol etmenin neredeyse hiç bellek gerektirmediğini, çözümün blokta nerede bulunduğunu, zorluğun blokların her 25 saniyede bir gelmesini nasıl sağladığını ve 2018'de madencilik donanımı hakkındaki tartışmanın nasıl sonuçlandığını.

Equihash, Lüksemburg Üniversitesi'nden Alex Biryukov ve Dmitry Khovratovich tarafından tasarlanan ve Şubat 2016'da NDSS sempozyumunda sunulan, bellek gereksinimi yüksek bir iş kanıtı algoritmasıdır. Genelleştirilmiş doğum günü problemine dayanır: Sözde rastgele dizelerden oluşan uzun bir listeden XOR sonucu sıfır olan küçük bir grup bulmak. Zcash geliştiricileri, Bitcoin'in kullandığı SHA-256d iş kanıtı algoritmasının yerine bunu Nisan 2016'da alfa test ağına ekledi. [protokol belirtimi](https://zips.z.cash/protocol/protocol.pdf), amacı şöyle özetliyor: Zcash “”Equihash bellek gereksinimi yüksek iş kanıtı algoritmasını kullanarak madencilikte merkezileşme sorununu ele almaya çalıştı.””

Bu neden önemli? İş kanıtı, Zcash geçmişini yeniden yazmayı maliyetli kılar. Her blok geçerli bir Equihash çözümü içermelidir ve düğümler, birikmiş işi en fazla olan geçerli Zincir'i izler. Bulmaca seçimi, hangi donanımın madencilik yapabileceğini de belirler; bu nedenle Equihash, topluluğun en büyük tartışmalarından birinin merkezinde yer aldı.

## Kısaca

- **Nedir:** Genelleştirilmiş doğum günü problemine dayanan, bellek gereksinimi yüksek bir iş kanıtı algoritması ([Biryukov ve Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Zcash sürümü:** Mainnet ve Testnet'te n = 200 ve k = 9. Çözüm, blok başlığından BLAKE2b ile üretilen, her biri 200 bitlik 2.097.152 dizeden oluşan bir listedeki 512 konumdan ibarettir.
- **Tasarımdan gelen asimetri:** Zcash'in 2016 madenci mücadelesinde kullanılan çözücüler, çözümlerin neredeyse tamamını bulmak için en az 144 MiB RAM gerektiriyordu; tek bir çalıştırma ortalama 1,88 çözüm buluyor. Bir düğüm, yalnızca 512 dizeyi yeniden hesaplayarak çözümü kontrol eder.
- **Blok kontrolü:** 1.344 baytlık çözüm blok başlığına eklenir ve başlığın tamamının SHA-256d özeti, `nBits` içinde kodlanmış hedefe eşit veya ondan küçük olmalıdır.
- **Zorluk:** Her bloktan sonra yeniden hesaplanır. [NU7](./NU7.md)'den beri her 25 saniyede bir blok hedefler ve son 102 bloğun ortalamasını alır.
- **ASIC'ler:** Equihash madencilik donanımı 2018'de piyasaya çıktı. Ardından Zcash Foundation tarafından düzenlenen bir topluluk paneli, ASIC direncini öncelik haline getirmemek için oy kullandı ve Zcash iş kanıtı algoritmasını hiç değiştirmedi.
- **İleriye bakış:** [Crosslink](./Crosslink_Protocol.md), Shielded Labs'in iş kanıtı madenciliğini korurken iş ispatı kesinliği ekleyecek bir önerisidir. Mainnet'te etkin değildir.

## Görsel benzetme

Madenciliğini yapmak istediğiniz bloğa bağlı, her birinde rastgele 200 sembollük bir desen bulunan yaklaşık iki milyon kart dağıtıldığını düşünün. Göreviniz, desenleri üst üste koyduğunuzda birbirini tamamen götüren 512 kartı bulmaktır. Bunu yapmanın pratik yolu, turlar halinde çalışmaktır: İlk 20 sembolü eşleşen kartları eşleştirin, sonra bu çiftleri sonraki 20 sembole göre eşleştirin ve toplam dokuz tur boyunca böyle devam edin. Kartları yaymak için çok büyük bir masaya ihtiyacınız vardır; bu masa belleği temsil eder. Yanıtınızı kontrol eden kişinin masaya ihtiyacı yoktur: 512 kart numarasını verirsiniz, yalnızca o kartları yeniden oluşturur ve desenlerin birbirini götürdüğünü, çiftlerin doğru sırayla oluşturulduğunu kontrol eder.

## Bir madenci çözümü nasıl bulur

Kurallar, [protokol belirtimi](https://zips.z.cash/protocol/protocol.pdf) belgesinin 7.7.1 ve 5.4.1.11 bölümlerinde yer alıyor.

1. **Çözüm olmadan başlığı alın.** Girdi; blok sürümü, önceki bloğun özeti, Merkle kökü, blok taahhütleri özeti, zaman, `nBits` ve 32 baytlık bir nonce'dur.
2. **Listeyi oluşturun.** n ve k değerleri ile `ZcashPoW` kullanılarak kişiselleştirilmiş BLAKE2b, bu girdiyle birlikte bir sayaç üzerinde çalıştırılır. Her çağrı 50 bayt, yani iki adet 200 bitlik dize üretir; böylece 1.048.576 çağrı, toplam 2.097.152 dizelik listeyi oluşturur.
3. **Listede arama yapın.** XOR sonucu sıfır olan 512 farklı liste konumu bulun. Equihash, algoritma bağlama adı verilen kuralları ekler: Çözüm içindeki 2, 4, 8 ve 256'ya kadar ilerleyen hizalı her dize grubu, sırasıyla 20, 40, 60 ve 160'a kadar sıfır bit ile başlayan bir değerin XOR sonucunu vermeli; ayrıca her grubun iki yarısı sabit bir sırada olmalıdır. Tasarımcılar, başka yöntemlerin aynı listeden düşük maliyetle çok sayıda ek çözüm üretmesini ve aynı konum kümesinin farklı bir sırayla yeniden sunulmasını önlemek için bu kuralları ekledi.
4. **Paketleyin.** Her konum 21 bitlik sayı olarak yazılır. 512 çarpı 21 bit, 1.344 bayttır.
5. **Zorluğu deneyin.** Çözümü başlığa ekleyin ve başlığın tamamını SHA-256d ile özetleyin. Sonuç hedefe eşit veya daha küçükse blok iş kanıtı kontrolünü geçer. Değilse nonce'u değiştirip yeniden başlayın. Her çalıştırma ortalama 1,88 geçerli çözüm bulur ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)) ve her çözüm hedefe karşı ayrı ayrı denenir.

## Çözümün blokta bulunduğu yer

Bir Zcash blok başlığı, Bitcoin'in düzenini izler; buna ek bir taahhüt alanı, daha büyük bir nonce ve Equihash çözümü eklenmiştir (protokol belirtimi, bölüm 7.6).

| Alan | Bayt | İçeriği |
|---|---|---|
| `nVersion` | 4 | Blok sürümü, şu anda 4 |
| `hashPrevBlock` | 32 | Önceki bloğun başlığının SHA-256d özeti |
| `hashMerkleRoot` | 32 | Bloğun işlemlerinin Merkle kökü |
| `hashBlockCommitments` | 32 | NU5'den beri Zincir geçmişi kökünün ve işlemlerin yetkilendirme verilerinin kökünün özeti ([ZIP 244](https://zips.z.cash/zip-0244)); önceki ağ yükseltmeleri bu alanı başka kökler için kullanıyordu |
| `nTime` | 4 | Unix zamanı biçiminde zaman damgası |
| `nBits` | 4 | Kısa biçimde hedef; Bitcoin ile aynı biçim |
| `nNonce` | 32 | Madencinin denemeler arasında değiştirdiği serbest alan (Bitcoin'de 4 bayt) |
| `solutionSize` | 3 | Her zaman 1.344 |
| `solution` | 1.344 | Equihash çözümü |

Her başlık toplam 1.487 bayttır. Boyut alanı, mümkün olan en kısa kodlamayı kullanmalıdır. Belirtim bunun nedenini açıklıyor: Aksi halde bir madenci, tek bir kodlama yerine aynı çözümün birkaç kodlamasını hedefe karşı deneyebilir.

## Çözmek neden bellek gerektirirken kontrol etmek gerektirmez

- **Çözüm.** Tur tur ilerleyen yöntem (Wagner algoritması) tüm listeyi ve oluşturduğu kombinasyonları bellekte tutar ve her turda sıralar. [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) tarafından Kasım 2016’da yayımlanan ve Zcash şirketi tarafından finanse edilen bir analiz, Zcash’in [açık kaynaklı madenci yarışmasına](https://zodl.com/open-source-miner-winners/) gönderilen çözücülerin, çözümlerin neredeyse tamamını verimli şekilde bulmak için en az 144 MiB belleğe ihtiyaç duyduğunu ve 128 MiB ile sınırlandırılmış bir sürümün bunların %97’sini yine de bulabildiğini ortaya koydu.
- **Doğrulama.** Bir düğüm yalnızca çözümde adı geçen 512 dizgeyi yeniden hesaplar ve XOR ile sıralama kurallarını denetler. Equihash makalesi doğrulamayı “anlık” olarak niteler; çünkü çözümdeki her dizge için yalnızca bir hash gerekir: Zcash için 512 hash.
- **Daha fazla bellek daha fazla hız demek değildir.** Minimumun üzerinde kalan bellek yalnızca az miktarda katkı sağlar; esas olarak bir makinenin aynı anda birkaç çözücü örneği çalıştırmasını sağlar (Openwall).
- **Kanıt değil, sezgisel bir yöntem.** Equihash tasarımcıları, daha az bellek kullanmanın çok daha fazla hesaplama gerektirdiğini savundu. Leo Alcock ve Ling Ren’in [2017 tarihli notu](https://doi.org/10.1145/3140649.3140652), bu ödünleşim için bilinen bir sınır olmadığını belirtti, bulguların acil bir tehdit ortaya koymadığını söyledi ve Equihash’ın güvenlik garantileri biçimsel olarak kanıtlanmamış sezgisel bir şema olarak ele alınması gerektiği sonucuna vardı.

## Zorluk ve blok zamanlaması

Bitcoin'den farklı olarak Zcash, hedefi ve dolayısıyla zorluğu her bloktan sonra yeniden hesaplar. Kural, bazı basitleştirmelerle DigiShield v3/v4'e dayanır (protokol belirtimi, bölüm 7.7.3):

1. Son 102 bloğun ortalama hedefini alın (NU7'den önce 17 blok).
2. Tek tek zaman damgaları yerine pencerenin her iki ucundaki 11 bloğun medyan zaman damgasını kullanarak bu blokların ne kadar sürdüğünü ölçün.
3. Beklenen süreden farkı yumuşatın: Farkın yalnızca dörtte biri hesaba katılır.
4. Sonucu beklenen sürenin %84'ü ile %132'si arasında sınırlandırın. Böylece yeni hedef, ortalama hedeften en fazla %16 düşük veya %32 yüksek olabilir.
5. Ortalama hedefi, ölçülen sürenin beklenen süreye oranına göre ölçeklendirin; kuralların izin verdiği en kolay hedefi aşmayın.

Bloklar arasındaki beklenen süre iki kez değişti:

| Başlangıç | Hedef aralık | Ortalama alma penceresi |
|---|---|---|
| Başlangıç, Ekim 2016 | 150 saniye | 17 blok (2.550 saniye) |
| [Blossom](./Blossom.md), blok 653.600, Aralık 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 saniye | 17 blok (1.275 saniye) |
| [NU7](./NU7.md), blok 3.543.405, Kasım 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 saniye | 102 blok (2.550 saniye) |

[ZIP 218](https://zips.z.cash/zip-0218), pencereyi 102 bloğa çıkardı; böylece zorluk, başlangıçta olduğu gibi, gerçek zamanda yeniden 2.550 saniyelik süre boyunca yumuşatılıyor. İki gerekçe sunuyor: Zorluk manipülasyonu saldırılarını kolaylaştırmamak ve blok sürelerindeki kısa vadeli dalgalanmaları azaltmak.

Madenciler için önemli diğer kurallar:

- **Zaman damgaları:** Bir bloğun zamanı, önceki 11 bloğun medyan zamanından sonra olmalı ve bu zamanın en fazla 90 dakika ilerisinde olabilir. Düğümler ayrıca kendi saatlerinden iki saatten daha ileri bir tarihe sahip blokları reddeder.
- **Yalnızca Testnet'te:** Önceki bloktan 450 saniyeden daha geç zaman damgasına sahip bir Testnet bloğu, minimum zorlukta çıkarılabilir. Mainnet'te böyle bir kural yoktur.
- **En iyi Zincir:** Her blok, hedefiyle ters orantılı miktarda iş sayılır ve düğümler toplam işi en fazla olan geçerli Zincir'i izler.

## Madencilik uygulamada

- **Havuzlar**, Zcash Stratum protokolü sürümünü kullanarak madencilerle iletişim kurar, [ZIP 301](https://zips.z.cash/zip-0301). Havuz, her bağlantı için 32 baytlık nonce'un ilk bölümünü belirler; böylece madenciler birbirlerinin işini tekrarlamaz ve madenci geri kalanını değiştirir. Havuz, `mining.set_target` ile bir hedef gönderir ve madenci bu hedefi karşılayan her çözümü `mining.submit` ile iletir. Havuzların madencilere ödeme yaparken saydığı paylar bu iletilerdir.
- **Özetleme hızı**, saniyedeki çözüm sayısıyla (Sol/s) ve bunun kSol/s gibi katlarıyla ölçülür. SHA-256 coinlerinde kullanılan saniyedeki özet sayılarıyla karşılaştırılamaz.
- **Donanım:** GPU'lar ve CPU'lar hâlâ Equihash çözücüleri çalıştırabilir, ancak aynı ağdaki Equihash ASIC'lerle rekabet ederler. [Zcash Madencilik Rehberi](/using-zcash/zcash-mining-guide) donanım, havuzlar ve kârlılık konularını ele alıyor.

## ASIC'ler ve 2018 tartışması

- **Nisan 2016:** Zcash Company'nin [Why Equihash?](https://zodl.com/why-equihash/) başlıklı yazısı, uygun maliyetli ASIC'lerin “”öngörülebilir gelecekte”” ortaya çıkmasının olası görünmediğini ve Equihash'de bir kusur bulursa iş kanıtı algoritmasını yeniden değiştirebileceğini söylüyordu.
- **Kasım 2016:** [Openwall analizi](https://www.openwall.com/articles/Zcash-Equihash-Analysis), Equihash'in bellek gereksiniminin yüksek, ancak sıralı bellek gereksiniminin yüksek olmadığını belirtti ve özel madencilik donanımının “”algılanan yeterli teşvik oluşursa/oluştuğunda”” ortaya çıkmasını bekledi.
- **Mayıs 2018:** Bitmain, Haziran ayında gönderilmek üzere Equihash için bir ASIC olan Antminer Z9 mini'yi [duyurdu](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash). [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/), ASIC direncini araştıracağını ve gerekli görürse bir ZIP hazırlayacağını söyledi. Zcash Company, Overwinter ve Sapling gönderirken teknik bir tutum almadığını, ancak ZIP sürecinden geçen bir ağ yükseltmesini değerlendireceğini [söyledi](https://zodl.com/zcash-company-statement-on-asics/).
- **Haziran 2018:** Montreal'deki Zcon0 sırasında, Zcash Foundation tarafından düzenlenen bir topluluk yönetişimi paneli, ASIC direncini önceliklendirmemek için 45'e karşı 19, uzun vadeli seçenekleri araştırmak içinse 38'e karşı 26 oy kullandı ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **Sonuç:** Değişiklik olmadı. Mevcut protokol belirtimi hâlâ n = 200 ve k = 9 değerlerini belirliyor. Zcash parametrelerini yeniden kullanan diğer coinler kendi tercihlerini yaptı: Örneğin Bitcoin Gold, n = 144 ve k = 5 değerleriyle Equihash'e geçeceğini [Haziran 2018'de duyurdu](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/).

## Equihash ve Zcash'in geleceği

- **NU7 bulmacayı olduğu gibi bıraktı.** Madenciler açısından blok aralığını, ortalama alma penceresini, blok sübvansiyonunu ve ücretlerin nasıl bölüşüldüğünü değiştirdi. Equihash parametreleri aynı kaldı.
- **Crosslink madenciliği sürdürüyor.** Shielded Labs' [Crosslink SSS](https://shieldedlabs.net/crosslink-faq/), tasarım gereği Zcash'in “”bir İş Kanıtı blokzinciri olarak kaldığını”” söylüyor: Madenciler hâlâ blok üretirken, staking yapılan ZEC tarafından desteklenen finalizer'lar bunların yanına bir kesinlik katmanı ekliyor. Crosslink hâlâ bir öneri. Ağ yükseltmesinin parçası olabilmesi için bir ZIP ile güçlü topluluk ve coin sahibi desteği gerekir.

## Sık yapılan hatalar

- **“Equihash bir özetleme işlevidir.”** Bu, bir iş kanıtı bulmacasıdır. Listesini oluşturmak için BLAKE2b kullanır; son zorluk kontrolünde ise SHA-256d kullanılır.
- **“Equihash ASIC'lerle çıkarılamaz.”** Çıkarılabilir. Equihash ASIC'ler 2018'den beri satılıyor.
- **“Daha fazla RAM, daha yüksek özetleme hızı demektir.”** Yalnızca çözücünün ihtiyaç duyduğu miktara kadar. Sonrasında ek bellek çoğunlukla daha fazla çözücü örneği çalıştırmanıza olanak tanır.
- **“Sol/s ile H/s aynıdır.”** Hayır. Sol/s, Equihash çözümlerini sayar ve bir çözücü çalıştırması yaklaşık iki çözüm bulur.
- **“NU7 madencilik algoritmasını değiştirdi.”** Hayır. Zorluk ayarlaması, 25 saniyelik bloklara ulaşmak için blok başına gereken işi azalttı; ancak madenciler aynı bulmacayı çözüyor.
- **“Crosslink madencilerin yerini alacak.”** Tasarımcılarına göre hayır. İş kanıtının üzerine kesinlik ekliyor.

## Sözlükçe

| Terim | Sade dille anlamı |
|---|---|
| Proof of work (PoW) | Bir sonraki bloğu kimin ekleyeceğine karar vermek için kullanılan, çözmesi maliyetli ve kontrolü ucuz bir bulmaca |
| Equihash | Zcash'in kullandığı, n = 200 ve k = 9 değerlerine sahip, bellek gereksinimi yüksek iş kanıtı algoritması |
| Generalized birthday problem | XOR sonucu sıfır olan, listedeki birkaç dizeyi bulma problemi; Equihash bunun üzerine kuruludur |
| Wagner's algorithm | Genelleştirilmiş doğum günü problemini çözmek için kullanılan tur tur ilerleyen yöntem |
| Algorithm binding | Yalnızca tur tur ilerleyen yöntemin çıktısına benzeyen çözümleri kabul eden ek Equihash kuralları |
| Nonce | Madencinin denemeler arasında değiştirdiği, başlıkta bulunan 32 baytlık alan |
| Target | Başlık özetinin aşmaması gereken sayı; daha düşük hedef daha yüksek zorluk demektir |
| `nBits` | Her blok başlığında saklanan hedefin kısa kodlaması |
| Block target spacing | Zorluğun hedeflediği bloklar arasındaki ortalama süre: NU7'den beri 25 saniye |
| Sol/s | Equihash özetleme hızının birimi olan saniyedeki çözüm sayısı |
| Stratum | Havuzların ve madencilerin işi paylaşmak için kullandığı protokol ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Burada Equihash çözmek için kullanılan, tek bir iş için tasarlanmış çip |

## SSS

**Zcash iş kanıtı algoritmasını hiç değiştirdi mi?** Hayır. Parametreler başlangıçtan beri n = 200 ve k = 9. Blossom ve NU7, bulmacayı değil blokların geliş sıklığını değiştirdi.

**Zcash blok başlığı neden Bitcoin'inkinden çok daha büyük?** Bunun başlıca nedeni 1.344 baytlık Equihash çözümü ve 4 bayt yerine 32 baytlık nonce kullanılmasıdır.

**Testnet blokları neden bazen neredeyse hiç iş yapılmadan bulunuyor?** Testnet, önceki bloktan 450 saniyeden daha geç zaman damgasına sahip blokları minimum zorlukta kabul eder. Mainnet bunu yapmaz.

**Zcash'i ekran kartıyla çıkarabilir miyim?** Bir GPU çözücüsü çalıştırabilirsiniz, ancak aynı ağdaki ASIC'lerle rekabet edersiniz. Önce [Zcash Madencilik Rehberi](/using-zcash/zcash-mining-guide)'ni okuyun ve kârlılığı kontrol edin.

**Equihash gizliliğimi etkiler mi?** Hayır. İş kanıtı blok üretimini güvence altına alır. Bir işlemin neleri açığa çıkardığı, kullandığı korumalı havuzlara ve adres türlerine bağlıdır; bkz. [Ödemenizi kim görebilirZcash ](/start-here/who-can-see-your-zcash-payment). (Zcash payment)

## Bilginizi sınayın

1. Bir Zcash Equihash çözümünde kaç liste konumu vardır ve bu neden 1.344 bayt tutar?
2. Bir bloğun iş kanıtı hangi iki kontrolden geçmelidir?
3. NU7 ortalama alma penceresini neden 17 bloktan 102 bloğa çıkardı?
4. Haziran 2018'deki topluluk paneli ASIC direnci hakkında ne karara vardı?

Yanıtlar: (1) Her biri 21 bit olan 512 konum; 512 × 21 bit = 1.344 bayt; (2) Çözüm geçerli bir Equihash çözümü olmalı ve başlığın tamamının SHA-256d özeti hedefe eşit veya hedeften küçük olmalı; (3) 25 saniyelik aralıkta zorluğu gerçek zamanda 2.550 saniye boyunca yumuşatmak, böylece zorluk manipülasyonunu kolaylaştırmamak ve blok sürelerindeki dalgalanmaları azaltmak için; (4) ASIC direncini önceliklendirmemek için 45'e karşı 19 oy kullandı ve Zcash Equihash'i korudu.

### Kaynaklar

[Equihash: Genelleştirilmiş Doğum Günü Problemine Dayanan Asimetrik İş Kanıtı (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), tam sürüm [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)'te

[Zcash Protokol Belirtimi, 7.6 ve 7.7 bölümleri](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Zcash Stratum Protokolü](https://zips.z.cash/zip-0301)

[ZIP 208: Daha Kısa Blok Hedef Aralığı](https://zips.z.cash/zip-0208)

[ZIP 218: 25 Saniyelik Blok Hedef Aralığı](https://zips.z.cash/zip-0218)

[Yeni Alfa Sürümü: Equihash ve Kurucu Ödülü (Nisan 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Why Equihash? (Nisan 2016)](https://zodl.com/why-equihash/)

[Zcash'in Equihash iş kanıtı şemasını kullanması üzerine bir analiz (Openwall, Kasım 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Açık Kaynaklı Madenci Mücadelesinin Kazananları Duyuruldu (Aralık 2016)](https://zodl.com/open-source-miner-winners/)

[Equihash Güvenliği Üzerine Bir Not (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain'in En Yeni Kripto ASIC'i Zcash Madenciliği Yapabiliyor (CoinDesk, Mayıs 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Zcash Foundation'in Zcash ASIC Direnci Tartışmasındaki Rolü (Mayıs 2018, arşivlendi)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash Company'nin ASIC'ler Hakkındaki Açıklaması (Mayıs 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash, ASIC Direncine Karşı Oy Kullanarak Büyük Madencilere Avantaj Sağladı (CoinDesk, Haziran 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink SSS (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## İlgili Sayfalar

| Sayfa | İlgili olma nedeni |
|---|---|
| [Zcash Madencilik Rehberi](/using-zcash/zcash-mining-guide) | Madencilik donanımını bir havuza yönlendirme |
| [Zcash Madencilik Havuzları](/using-zcash/zcash-mining-pools) | Equihash madencilerini kabul eden havuzlar |
| [NU7](./NU7.md) | Blokları 25 saniyeye geçiren ağ yükseltmesi |
| [Blossom](./Blossom.md) | Blokları 150 saniyeden 75 saniyeye geçiren ağ yükseltmesi |
| [25 Saniyelik Bloklar Gerçekte Neleri Değiştiriyor](/research/what-25-second-blocks-actually-change) | NU7 sonrasındaki zorluk penceresi ve eski bloklar |
| [Crosslink Protokolü](./Crosslink_Protocol.md) | İş kanıtının yanında yer alacak önerilen kesinlik katmanı |
| [Özetleme İşlevleri](/zero-to-zero-knowledge/hash-functions) | Zcash arkasındaki BLAKE2b, SHA-256 ve diğer özetleme işlevleri |

---
