# Zcash Testnet

## Özet

- **Testnet**, Mainnet ile aynı kurallara sahip, yazılımları ve ağ yükseltmelerini para riske atmadan denemek için kullanılan ayrı bir Zcash blokzincirdir (blockchain).
- Bu ağdaki coin’ler **TAZ** olarak adlandırılır. Bunların değeri yoktur ve ZEC ile takas edilemezler.
- Ağ yükseltmeleri, Mainnet’te etkinleştirilmeden önce Testnet’te test edilir.
- TAZ edinmek için Testnet cüzdanına veya düğümüne ve bir faucet’e ihtiyacınız vardır. [Zkool](/using-zcash/wallets) ve Zingo!, Cüzdanlar sayfasında Testnet desteğini listeler.
- Gerçek ZEC varlıkları Testnet adresine göndermeyin. İki ağ birbirinden ayrıdır.

## Zcash Testnet Nedir?

**Zcash Testnet**, gerçek Zcash ana ağının (Mainnet) paralelindeki bir blokzincirdir; aynı protokolü, kuralları ve işlem mantığını birebir uygular, ancak 2 temel farkı vardır:

1. **Coin’lerin gerçek bir parasal değeri yoktur**; ZEC değil, **TAZ** olarak adlandırılırlar ve yalnızca test amacıyla kullanılırlar.  
2. Ağ yükseltmeleri, araçlar ve yazılımlar gerçek Zcash blokzincirinde kullanıma sunulmadan önce burada test edilir.  

Başka bir deyişle Testnet, geliştiricilerin, denetçilerin ve ürün geliştirenlerin gerçek parayı riske atmadan fikirleri deneyebileceği bir **deneme alanı veya deney ortamı** gibidir.


## Testnet Neden Var?

Testnet, blokzincir geliştirme açısından çok önemlidir; çünkü **Zcash gibi gerçek blokzincirler değiştirilemezdir**: İşlemler ana ağda onaylandıktan sonra geri alınamaz. Testnet, özellikleri Mainnet’te kullanıma sunmadan önce denemek, test etmek ve hatalarını ayıklamak için **güvenli bir kopya** sağlar.

### Testnet’in Kullanım Alanları

#### 1. Yazılım Geliştirme ve Entegrasyon

Cüzdan, borsa, madencilik yazılımı veya gizlilik araçları geliştirenler bunları Testnet’te güvenle test edebilir. Test edilebilecek özellikler şunlardır:

- İşlem gönderme ve alma  
- Sıfır değerli TAZ coin’lerle yeni bloklar kazma  
- Kullanıcı arayüzleri ve API’ler oluşturma  
- İşlem gizliliği özelliklerini test etme (şeffaf ve korumalı işlemler)  

**Örnek:**  
[`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) gibi araçlar, işlem oluşturmak ve Zcash korumalı varlık işlevlerini test etmek için Testnet’i kullanır.  

**Gerçek yaşamdan bir senaryo:**  
Bir cüzdan geliştiricisi, Mainnet’te kullanıma sunmadan önce yazılımını bir Testnet RPC uç noktasına bağlayıp adres oluşturma, korumalı işlem gönderme ve bakiyeleri doğrulama gibi tüm adımları simüle edebilir.

#### 2. Ağ Yükseltmelerini Test Etme

Zcash temel protokolünü düzenli olarak yükseltir (örneğin NU6.3, Ironwood ve NU7). Testnet’te yeni yükseltmeler **Mainnet’ten önce** etkinleştirilir. Böylece geliştiriciler ve topluluk hataları belirleyip düzeltebilir.

**Örnek:**  
Yeni bir konsensüs kuralı veya işlem türü önce Testnet’e eklenir. Testler başarıyla tamamlandıktan sonra, önceden belirlenmiş bir blok yüksekliğinde Mainnet’te etkinleştirilir.

#### 3. Düğüm Uygulamalarını Test Etme

Zcash tarafından sürdürülen düğüm **Zebra**’dır (Zcash Foundation tarafından sürdürülen Rust tabanlı düğüm); sürdürülen cüzdan ise [Zallet](https://github.com/zcash/zallet)’dır. İlk düğüm uygulaması olan `zcashd`, 18 Temmuz 2026’da otomatik destek sonu nedeniyle durduruldu ve artık sürdürülmüyor. [zcashd üzerinden Zebra ve Zallet’ye geçiş kılavuzuna bakın](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet, düğümlerin gerçek koşullarda finansal risk olmadan test edilmesini sağlar.

Düğüm geliştiricileri şunları yapabilir:

- Blok yayılımını doğrulama  
- RPC arayüzlerini test etme  
- Düğüm davranışını yük altındayken gözlemleme  
- Madencilik yazılımlarıyla etkileşimleri test etme  

#### 4. Öğrenme ve Eğitim

Yeni başlayanlar, madencilik, korumalı işlem oluşturma ve Birleşik Adresleri kullanma gibi Zcash özelliklerini öğrenebilir.  
Topluluk eğitimleri ve belgeler, **Testnet faucet’lerine, blok gezginlerine ve kılavuzlara** erişim sağlar.


## Testnet’in Gerçek Kullanım Alanları

### 1. Geliştirici Testleri (Cüzdan / Uygulama)

- Zcash Testnet’e bağlanma  
- Bir faucet’ten TAZ isteme  
- Korumalı işlemler gönderme  
- Gizliliği ve kullanıcı arayüzünün kararlılığını doğrulama  

Hata yapılsa bile gerçek ZEC kaybedilmez.

### 2. Borsa Entegrasyonu Testleri

- Bir Testnet düğümü çalıştırma  
- İşlemleri işlemek için Zebrad JSON-RPC uç noktalarını kullanma  
- Otomatik para yatırma/çekme mantığını test etme  

Bu, üretim kodunun güvenli olmasını sağlar ve finansal kayıpları önler.

### 3. Madencilik Kurulumu Denemeleri

- Madencilik şablonlarını kullanma  
- Blok doğrulamayı test etme  
- Madencilik ödüllerini gözlemleme (yalnızca TAZ)  
- Madencilik performansını ayarlama  

Mainnet’e geçerken hizmet kesintilerini veya kazanç kayıplarını önler.

### 4. Akademik Araştırma / Protokol Araştırması

Araştırmacılar, Testnet’i kullanarak **durumsuz doğrulama**, **sıfır bilgi kanıtı optimizasyonu** veya başka protokol deneyleri gibi yenilikleri test edebilir.  
İleri düzey kullanıcılar, özel deneyler için **özel Testnet’ler veya regtest ortamları** da çalıştırabilir.


## Mainnet ve Testnet Arasındaki Temel Farklar

| Özellik               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Coin’lerin değeri        | Gerçek ZEC         | TAZ (parasal değeri yoktur)  |
| Risk                  | Finansal risk   | Test için güvenli         |
| Protokol yükseltmeleri     | Üretim ortamı       | Erken etkinleştirme         |
| Madencilik ödülleri        | Gerçek ihracat    | Yalnızca test ödülü         |
| Ağın kullanım amacı       | Canlı işlemler| Test ve geliştirme  |

## Yaygın Yanlış Anlamalar

- **Testnet coin’lerinin bir değeri vardır** -> Yanlış, TAZ sıfır değere sahiptir.  
- **Testnet coin’lerini kaybetmek önemlidir** -> Yanlış, gerçek bir değer kaybedilmez.  
- **Testnet ve Mainnet aynıdır** -> Yanlış. Testnet sıfırlanabilir ve Mainnet gibi ekonomik güvenceye sahip değildir.

---

## TAZ Nedir?

**TAZ**, Zcash coin’lerinin Testnet sürümüdür:  

- Gerçek para değildir; ZEC veya itibari parayla takas edilemez  
- Test, geliştirme ve öğrenme amacıyla kullanılır  
- Tüm Zcash kurallarına uyar: Gönderilebilir, kazılabilir ve korumalı adreslerde kullanılabilir  

**Örnek:**  
Bir geliştirici, gerçek ZEC parasını riske atmadan bir cüzdan özelliğini test etmek için 100 TAZ coin’ini bir Testnet adresinden diğerine gönderebilir.  

TAZ’i **Zcash Testnet için “oyun parası”** olarak düşünebilirsiniz.


## Faucet’ler Nedir?

**Faucet**, test amacıyla ücretsiz TAZ coin’i veren bir hizmettir:

- Genellikle web siteleri veya API’lerdir  
- Kullanıcılar bir Testnet adresi verir; faucet küçük miktarda TAZ gönderir  
- TAZ coin’lerini elle kazma ihtiyacını ortadan kaldırır  

**Örnek:**  
1. Bir Testnet faucet’ini ziyaret edin (ör. [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Testnet adresinizi girin  
3. TAZ isteyin  
4. İşlem onaylandıktan sonra TAZ alın ve test etmeye başlayın  

Faucet’ler zamanla açılıp kapanabilir. [Faucets](/using-zcash/faucets) sayfasında wiki’nin bildiği faucet’ler listelenir.

**Önemi:**  
- ZEC varlıklarını riske atmadan güvenli test yapma  
- Yeni başlayanlar ve geliştiriciler için erişilebilirlik  
- Cüzdanlar, borsalar ve uygulamalar için hızlı prototip oluşturma



## Zkool ve Zingo! Cüzdanları

### Zkool

- İleri düzey Zcash kullanıcıları için çok hesaplı cüzdan  
- Kurtarma ifadelerini, görüntüleme anahtarlarını, şeffaf ve korumalı adresleri destekler  
- Tam düğümler veya lightwallet sunucuları üzerinden Mainnet’e, Testnet’e ya da Regtest’e bağlanabilir

### Zingo!

- Gizlilik ve kullanım kolaylığına odaklanan mobil cüzdan  
- Korumalı ve birleşik adresleri destekler  
- Testnet desteğini [Wallets](/using-zcash/wallets) sayfasında listeler

## Cüzdanlarda Testnet’i Etkinleştirme

### Zkool Cüzdanı

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**İpuçları:**  
- Ağ değiştirirken cüzdan yeniden başlayabilir  
- Mainnet ZEC hesapları etkilenmez  
- İstenirse bir Testnet lightwallet sunucusu kullanın

### Zingo! Cüzdanı

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Etkinleştirildikten sonra cüzdanlar TAZ gönderebilir ve alabilir, korumalı işlemleri test edebilir ve güvenle denemeler yapabilir.


## Testnet’i Etkinleştirdikten Sonra

- İşlemler Mainnet’teki gibi çalışır, ancak **TAZ sıfır değere sahiptir**  
- Korumalı işlemler, birden çok adres ve gizlilik özellikleri test edilebilir  
- Geliştiriciler, gerçek ZEC varlıklarını riske atmadan özelliklerdeki hataları ayıklayıp test edebilir


## Kısa Özet

- **Zcash Testnet**, geliştirme, test ve denemeler için güvenli bir ortamdır  
- Kullanım alanları: geliştirici testleri, düğüm testleri, borsa entegrasyonu, araştırma ve eğitim  
- **TAZ coin’leri**, ZEC yerine kullanılır ve gerçek bir değere sahip değildir  
- Testnet, özellikleri Mainnet’te canlıya almadan önce kullanılması gereken temel bir araçtır

## İlgili sayfalar

- [Faucets](/using-zcash/faucets): TAZ edinme
- [Wallets](/using-zcash/wallets): Testnet desteği olan cüzdanlar
- [Zebra Full Node](/zcash-tech/zebra-full-node): Testnet için çalıştırılacak düğüm
- [Zcash Network Upgrades](/start-here/network-upgrades): Mainnet’ten önce nelerin test edildiği
