<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# FROST

FROST, bir grup kişinin tek bir anahtarın denetimini paylaşmasını sağlar. Her kişi anahtarın bir parçasını elinde tutar ve imza atmak için belirli sayıda kişinin (örneğin 5 kişiden herhangi 3’ünün) birlikte hareket etmesi gerekir. Sonuçta tek bir sıradan imza ortaya çıkar; bu nedenle ağı izleyen hiç kimse birden fazla kişinin işin içinde olduğunu anlayamaz.

## Kısa bakış

| | |
|---|---|
| **Tam adı** | Esnek Tur-İyileştirmeli Schnorr Eşik İmzaları (threshold signatures) |
| **Geliştirenler** | Chelsea Komlo (Waterloo Üniversitesi, Zcash Foundation) ve Ian Goldberg (Waterloo Üniversitesi) |
| **Nedir?** | Bir eşik imzası ve dağıtık anahtar üretimi (distributed key generation, DKG) protokolü |
| **Tur sayısı** | İki turlu imzalama veya bir ön işleme aşamasıyla tek tur |
| **Çıktı** | Tek bir Schnorr imzası; böylece işlem sıradan bir işlem gibi görünür |
| **Standart** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Haziran 2024 |
| **Zcash’da** | Gözetim, emanet, gözetimsiz hizmetler ve Zcash Shielded Assets (ZSA) için korumalı ZEC harcama yetkisinin ortak denetimi |

## Arka plan: Schnorr imzaları

Bir Schnorr dijital imza, üç algoritmadan oluşur: `KeyGen`, `Sign` ve `Verify`. Buradaki temel avantajları, birden fazla anahtar aynı iletiyi imzaladığında imzaların tek bir imzada birleştirilebilmesidir. Bu, çoklu imzalı ödemelerin ve diğer çok taraflı işlemlerin boyutunu önemli ölçüde küçültebilir.

## FROST ne ekliyor?

FROST, Schnorr şemasının bir eşik sürümüdür. Eşik düzeninde, ortak bir özel anahtarın payını elinde tutan belirli sayıda imzalayanın imza atmak için birlikte hareket etmesi gerekir. Birlikte hareket etmek ağ turları gerektirir; bu da paylar kısıtlı cihazlarda bulunduğunda veya ağlar güvenilir olmadığında sorun yaratır. FROST bu maliyeti azaltır:

- **Az sayıda tur.** 2 turlu bir protokol olarak veya bir ön işleme aşamasından sonra tek bir imzalama turuyla çalışır.
- **Paralel imzalama.** Sahteciliğe yönelik saldırılara karşı da koruma sağlayan bir teknik sayesinde, sınırsız sayıda imzalama işlemi aynı anda güvenle yürütülebilir.
- **Kötü davranışların ele alınması.** Bir katılımcı kötü davranırsa protokol durdurulabilir; bu katılımcı belirlenir ve sonraki işlemlerden çıkarılır.
- **Kanıtlanmış güvenlik.** [Makale](https://eprint.iacr.org/2020/852.pdf#page=16), ayrık logaritma probleminin zor olduğu ve saldırganın eşik sayısından daha az katılımcıyı denetlediği varsayımları altında, seçilmiş ileti saldırılarına karşı güvenliği kanıtlar.

Video: [Eşik İmzalar Nedir? Chelsea Komlo, Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Nasıl çalışır?

1. **Anahtar üretimi.** *n* katılımcı, ortak bir doğrulama anahtarı oluşturmak için dağıtık anahtar üretimi (DKG) protokolünü çalıştırır. Her katılımcı, özel bir gizli anahtar payına ve açık bir doğrulama anahtarı payına sahip olur.
2. **İmzalama.** Ardından *n* katılımcıdan herhangi *t* tanesi eşik imzalama protokolünü çalıştırır ve birlikte geçerli bir Schnorr imzası üretir.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Bir benzetme

FROST, yalnızca yetkili anahtar sahiplerinden yeterli sayıda kişi anahtarlarını aynı anda çevirdiğinde açılan bir emanet kasası gibidir. Her anahtar sahibinin orada bulunması gerekmez; 5 kişiden herhangi 3’ü gibi belirli sayıda kişinin bulunması yeterlidir. Kasa açıldıktan sonra dışarıdan bakan biri hangi anahtar sahiplerinin geldiğini veya birden fazla kişinin işin içinde olduğunu anlayamaz. Benzer şekilde bir grup, Zcash işlemini birlikte yetkilendirirken ağda sıradan görünen tek bir imza yer alır.

## Ayrıntılı inceleme

### Anahtar üretimi (DKG)

Bu aşamada uzun süre kullanılacak gizli anahtar payları ve ortak bir doğrulama anahtarı oluşturulur; aşamayı *n* katılımcı yürütür.

- FROST, Pedersen’in DKG’sini (GJKR03) temel alır. Bu DKG, alt yordamlar olarak Shamir’in gizli paylaşımını ve Feldman’ın doğrulanabilir gizli paylaşımını kullanır.
- Her katılımcı ayrıca kendi gizli değerine ilişkin bir sıfır bilgi kanıtı (zero-knowledge proof) gönderir; bu kanıtın kendisi bir Schnorr imzasıdır. Bu, *t* ≥ *n*/2 olduğunda sahte anahtar saldırılarına karşı koruma sağlar.
- Aşamanın sonunda ortak bir doğrulama anahtarı `vk` bulunur. Her katılımcı Pᵢ, uzun süre kullanılacak gizli bir pay `(i, skᵢ)` ve bir doğrulama anahtarı payı `vkᵢ = skᵢ·G` tutar. Diğer katılımcılar, Pᵢ’nin imza paylarını denetlemek için `vkᵢ` kullanır; dış taraflar ise gruptan gelen imzaları doğrulamak için `vk` kullanır.

### Eşik imzalama

Bu aşamada, ek etkileşim gerektirmeden her imzanın nonce’unu üretmek için toplamsal gizli paylaşım ve pay dönüşümü kullanılır. Ayrıca eşzamanlılığı sınırlamadan bilinen sahtecilik saldırılarını engellemek için bağlayıcı tekniklerden yararlanılır.

**Ön işleme (bir kez yapılır, birçok imzada yeniden kullanılır).** Her katılımcı, daha sonra kullanmak üzere sabit sayıda eliptik eğri (EC) noktası çifti hazırlar.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**1. imzalama turu.** Her katılımcı Pᵢ özel bir nonce çifti `(dᵢ, eᵢ)` ve bunlara karşılık gelen EC noktaları `(Dᵢ, Eᵢ)` üretir, ardından noktaları herkese yayınlar ve aldığı çiftleri saklar.

**2. imzalama turu.** Bu işlemde *n* katılımcıdan *t* tanesi iş birliği yaparak imzayı oluşturur. Temel teknik, *t*-üzerinden-*t* toplamsal gizli paylaşımdır. Bu teknik, saldırganların farklı imzalama işlemlerinin imza paylarını birleştirmesini veya imzalayanların ya da yayınlanan noktaların sırasını değiştirmesini engelleyerek sahteciliği önler.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

`c` meydan okuması hesaplandıktan sonra her katılımcı, tek kullanımlık nonce’larından ve uzun dönemli payından (grup anahtarının *t*−1 dereceli Shamir payı) bir yanıt `zᵢ` hesaplar ve `zᵢ` yayınlar.

[makalenin tamamını](https://eprint.iacr.org/2020/852.pdf) okuyun.

## FROST daha geniş ekosistemde

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)**, eşik imzalama sistemleri için kendi sürümünü geliştirdi. İmza birleştirici rolünü kaldırdığı için her katılımcı diğerlerinin çalışmalarını doğrular; tek seferlik ön işleme aşamasının yerine de üçüncü bir imzalama turu koyar.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)**, [Liquid yan zinciri](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/) için önerilen ve FROST gibi eşik şemalarının etrafında bir sarmalayıcıdır. Aksaklık yaratan imzalayanlar ve çok yüksek ağ gecikmesi olsa bile, dürüst imzalayanlardan oluşan bir yeter sayının her zaman geçerli bir imza alabilmesini garanti eder.
- **IETF.** İki turlu sürüm, IRTF Crypto Forum Research Group’ta incelendikten sonra Haziran 2024’te [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) olarak yayımlandı. Böylece yazılımların, donanım cihazlarının ve hizmetlerin uygulayabileceği standartlaştırılmış bir şema hâline geldi.

## Zcash için anlamı

FROST, farklı yerlerdeki birkaç tarafın korumalı ZEC harcama yetkisini birlikte denetlemesini sağlar. Anahtarın tamamı tek bir kişinin elinde bulunmaz ve işlem diğer tüm korumalı işlemler gibi görünür. Bu, ödemelerin izlenmesine karşı güçlü bir direnci korur ve analiz için kullanılabilecek blokzincir verilerini sınırlar.

Emanet hizmeti sağlayıcılarını, DAO ve ekip hazinelerini, saklama hizmeti sağlayıcılarını ve diğer gözetimsiz hizmetleri destekler. Ayrıca Zcash Shielded Assets (ZSA) kapsamındaki harcama ve ihraç yetkisini yönetmek için de doğal bir seçenektir.

Ne zaman kullanılacağını, ödünleşimleri ve hangi araçların desteklediğini öğrenmek için [FROST ve Eşik Saklama](/zcash-tech/frost-threshold-custody) sayfasını okuyun. Uygulamalı anlatımlar için [Zkool çoklu imza](/guides/zkool-multisig) ve [YWallet FROST demo](/guides/ywallet-frost-demo) kılavuzlarına bakın.

## Yaygın hatalar

- **FROST ile geleneksel zincir üstü çoklu imzayı karıştırmak.** Geleneksel çoklu imza, zincir üstünde birden fazla imzalayanı veya birden fazla imzayı açığa çıkarabilir. FROST tek bir birleştirilmiş Schnorr imzası üretir; bu nedenle işlem, tek imzalı bir işlemden ayırt edilemez.
- **Eşik sayısından daha az katılımcının imza atabileceğini varsaymak.** Yalnızca eşik sayısında katılımcı (n katılımcıdan t tanesi) birlikte hareket ederek geçerli bir imza üretebilir; daha küçük hiçbir grup bunu yapamaz.
- **FROST’nin zincir dışındaki her şeyi gizlediğini varsaymak.** FROST zincir üstündeki imzayı korur; ancak imzalayanlar arasındaki koordinasyon yine zincir dışında gerçekleşir ve kendine özgü gizlilik ve güvenlik kontrolleri gerektirir.

## İlgili sayfalar

- [FROST ve Eşik Saklama](/zcash-tech/frost-threshold-custody): ne zaman kullanılacağı ve hangi araçların desteklediği.
- [Halo](/zcash-tech/halo): Zcash’ın Orchard havuzunda kullanılan, güven gerektirmeyen ve özyinelemeli kanıt sistemi.
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys): korumalı işlemler için seçici açıklama.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): FROST’nin harcama ve ihraç yetkisinin yönetilmesine yardımcı olduğu alan.
- [Zcash Cüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing): Zcash gizlilik altyapısının bir diğer temel bileşeni.

## Daha fazla bilgi

- [Coinbase: Eşik İmzaları](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Gizli Paylaşım: açıklama ve örnek](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Schnorr dijital imzalar hakkında kısa video](https://youtu.be/r9hJiDrtukI?t=19)
