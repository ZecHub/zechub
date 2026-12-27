# Zcash Testnet

## Kısaca

- **Testnet**, yazılımları ve ağ yükseltmelerini para riske atmadan denemek için kullanılan, Mainnet ile aynı kurallara sahip ayrı bir Zcash blokzincirdir.
- Coin’leri **TAZ** olarak adlandırılır. Bunların değeri yoktur ve ZEC ile takas edilemezler.
- Ağ yükseltmeleri, Mainnet’te etkinleştirilmeden önce Testnet’te test edilir.
- TAZ edinmek için bir Testnet cüzdanına veya düğümüne ve bir faucet’e ihtiyacınız vardır. [Zkool](/using-zcash/wallets) ve Zingo!, Cüzdanlar sayfasında Testnet desteğini listeler.
- Gerçek ZEC’i bir Testnet adresine göndermeyin. İki ağ birbirinden ayrıdır.

## Zcash Testnet Nedir?

**Zcash Testnet**, gerçek Zcash ana ağının (Mainnet) paralelindeki bir blokzincirdir; protokolü, kuralları ve işlem mantığını aynen yansıtır, ancak iki önemli farkı vardır:

1. **Coin’lerin gerçek bir parasal değeri yoktur**; bunlara ZEC değil, **TAZ** denir ve yalnızca test amacıyla kullanılırlar.  
2. **Ağ yükseltmeleri, araçlar ve yazılımlar**, gerçek Zcash blokzincirinde kullanıma sunulmadan önce ilk olarak burada test edilir.  

Başka bir deyişle Testnet, geliştiricilerin, denetçilerin ve ürün geliştirenlerin gerçek parayı riske atmadan fikirleri deneyebileceği bir **deneme ortamı veya deneysel ortam** gibidir.


## Testnet Neden Var?

**Zcash gibi gerçek blokzincirler değiştirilemez** olduğundan Testnet, blokzincir geliştirme sürecinde çok önemlidir: Ana ağda işlemler onaylandıktan sonra geri alınamazlar. Testnet; özellikleri Mainnet’te kullanıma sunmadan önce denemek, test etmek ve hatalarını ayıklamak için **güvenli bir kopya** sağlar.

### Testnet’in Kullanım Alanları

#### 1. Yazılım Geliştirme ve Entegrasyon

Cüzdan, borsa, madencilik yazılımı veya gizlilik araçları geliştiren geliştiriciler bunları Testnet’te güvenle test edebilir. Test edilebilecekler şunlardır:

- İşlem gönderme ve alma  
- Sıfır değerli TAZ coin’leriyle yeni bloklar kazma  
- Kullanıcı arayüzleri ve API’ler oluşturma  
- İşlem gizliliği özelliklerini test etme (şeffaf ve korumalı)  

**Örnek:**  
[`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) gibi araçlar, işlem oluşturmak ve Zcash korumalı varlık işlevlerini test etmek için Testnet’i kullanır.  

**Gerçek yaşamdan bir örnek:**  
Bir cüzdan geliştiricisi, yazılımını bir Testnet RPC uç noktasına bağlayarak Mainnet’te kullanıma sunmadan önce adres oluşturma, korumalı işlem gönderme ve bakiyeleri doğrulama gibi tüm süreci simüle edebilir.

#### 2. Ağ Yükseltmelerini Test Etme

Zcash, temel protokolünü düzenli olarak yükseltir (örneğin NU6.3, Ironwood ve NU7). Testnet, yeni yükseltmeleri **Mainnet’ten önce** etkinleştirerek geliştiricilerin ve topluluğun hataları belirleyip düzeltmesini sağlar.

**Örnek:**  
Yeni bir konsensüs kuralı veya işlem türü önce Testnet’e eklenir. Testler başarıyla tamamlandıktan sonra önceden belirlenen bir blok yüksekliğinde Mainnet’te etkinleştirilir.

#### 3. Düğüm Uygulamalarını Test Etme

Zcash tarafından bakımı yapılan düğüm **Zebra**’dır (Zcash Foundation tarafından bakımı yapılan Rust tabanlı düğüm); bakımı yapılan cüzdan ise [Zallet](https://github.com/zcash/zallet)’dır. İlk düğüm uygulaması olan `zcashd`, 18 Temmuz 2026’da otomatik destek sonu durdurmasına ulaştı ve artık bakımı yapılmıyor. [zcashd’ten Zebra ve Zallet’ye geçiş kılavuzuna bakın](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet, düğümlerin finansal risk olmadan gerçek koşullarda test edilmesini sağlar.

Düğüm geliştiricileri şunları yapabilir:

- Blok yayılımını doğrulama  
- RPC arayüzlerini test etme  
- Düğümlerin yük altındaki davranışını gözlemleme  
- Madencilik yazılımıyla etkileşimleri test etme  

#### 4. Öğrenme ve Eğitim

Yeni başlayanlar, madencilik, korumalı işlemler oluşturma ve Birleşik Adresleri kullanma gibi Zcash özelliklerini öğrenebilir.  
Topluluk eğitimleri ve belgeleri, **Testnet faucet’lerine, blok gezginlerine ve kılavuzlara** erişim sağlar.


## Testnet’in Gerçek Kullanım Alanları

### 1. Geliştirici Testleri (Cüzdan / Uygulama)

- Zcash Testnet’e bağlanın  
- Bir faucet’ten TAZ isteyin  
- Korumalı işlemler gönderin  
- Gizliliği ve kullanıcı arayüzünün kararlılığını doğrulayın  

Hata yapılsa bile gerçek ZEC kaybedilmez.

### 2. Borsa Entegrasyon Testleri

- Bir Testnet düğümü çalıştırın  
- İşlemleri işlemek için Zebrad JSON-RPC uç noktalarını kullanın  
- Otomatik yatırma ve çekme mantığını test edin  

Bu, üretim kodunun güvenli olmasını sağlar ve finansal kayıpları önler.

### 3. Madencilik Kurulumu Denemeleri

- Madencilik şablonlarını kullanın  
- Blok doğrulamayı test edin  
- Madencilik ödüllerini gözlemleyin (yalnızca TAZ)  
- Madencilik performansını ayarlayın  

Mainnet’e geçerken kesintileri veya kazanç kaybını önler.

### 4. Akademik Araştırma ve Protokol Araştırması

Araştırmacılar, **durumsuz doğrulama**, **sıfır bilgi kanıtı optimizasyonu** veya diğer protokol deneyleri gibi yenilikleri Testnet’i kullanarak test edebilir.  
İleri düzey kullanıcılar, özel deneyler için **özel Testnet’ler veya regtest ortamları** da çalıştırabilir.


## Mainnet ile Testnet Arasındaki Temel Farklar

| Özellik               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Coin’lerin değeri        | Gerçek ZEC         | TAZ (parasal değeri yoktur)  |
| Risk                  | Finansal risk   | Testler için güvenli         |
| Protokol yükseltmeleri     | Üretim ortamı       | Erken etkinleştirme         |
| Madencilik ödülleri        | Gerçek ihraç    | Yalnızca test ödülü         |
| Ağın kullanım amacı       | Canlı işlemler| Test ve geliştirme  |

## Yaygın Yanılgılar

- **Testnet coin’lerinin değeri vardır** -> Yanlış, TAZ sıfır değerindedir.  
- **Testnet coin’lerini kaybetmek önemlidir** -> Yanlış, gerçek bir değer kaybedilmez.  
- **Testnet ile Mainnet aynıdır** -> Yanlış. Testnet sıfırlanabilir ve Mainnet gibi ekonomik güvenceye sahip değildir.

---

## TAZ Nedir?

**TAZ**, Zcash coin’lerinin Testnet sürümüdür:  

- Gerçek para değildir; ZEC veya itibari para ile takas edilemez  
- Test, geliştirme ve öğrenme amacıyla kullanılır  
- Tüm Zcash kurallarına uyar: gönderilebilir, kazılabilir ve korumalı adreslerde kullanılabilir  

**Örnek:**  
Bir geliştirici, gerçek ZEC’i riske atmadan bir cüzdan özelliğini test etmek için bir Testnet adresinden diğerine 100 TAZ gönderebilir.  

TAZ’i **Zcash Testnet için oyun parası** gibi düşünebilirsiniz.


## Faucet’ler Nedir?

**Faucet**, test amacıyla ücretsiz TAZ coin’i veren bir hizmettir:

- Genellikle web siteleri veya API’lerdir  
- Kullanıcılar bir Testnet adresi verir; faucet az miktarda TAZ gönderir  
- TAZ’i elle kazma ihtiyacını ortadan kaldırır  

**Örnek:**  
1. Bir Testnet faucet’ini ziyaret edin (ör. [fauzec.com](https://fauzec.com/))  
2. Testnet adresinizi girin  
3. TAZ isteyin  
4. İşlem onaylandıktan sonra TAZ alın ve test etmeye başlayın  

Faucet’ler gelir ve gider. [Faucets](/using-zcash/faucets) sayfasında wiki’nin bildiği faucet’ler listelenir.

**Neden önemlidir:**  
- ZEC’i riske atmadan güvenli test yapma  
- Yeni başlayanlar ve geliştiriciler için erişilebilirlik  
- Cüzdanlar, borsalar ve uygulamalar için hızlı prototipleme



## Zkool ve Zingo! Cüzdanları

### Zkool

- İleri düzey Zcash kullanıcılarına yönelik çok hesaplı cüzdan  
- Kurtarma ifadelerini, görüntüleme anahtarlarını, şeffaf ve korumalı adresleri destekler  
- Tam düğümler veya lightwallet sunucuları aracılığıyla Mainnet’e, Testnet’e ya da Regtest’e bağlanabilir

### Zingo!

- Gizlilik ve kullanım kolaylığına odaklanan mobil cüzdan  
- Korumalı ve birleşik adresleri destekler  
- Testnet desteğini [Wallets](/using-zcash/wallets) sayfasında listeler

## Cüzdanlarda Testnet’i Etkinleştirme

### Zkool Cüzdan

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
- Ağlar arasında geçiş yaparken cüzdan yeniden başlayabilir  
- Mainnet ZEC hesapları etkilenmez  
- İstenirse bir Testnet lightwallet sunucusu kullanın

### Zingo! Cüzdan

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

- İşlemler Mainnet’teki gibi işler, ancak **TAZ sıfır değerindedir**  
- Korumalı işlemler, birden çok adres ve gizlilik özellikleri test edilebilir  
- Geliştiriciler gerçek ZEC’i riske atmadan hata ayıklayabilir ve özellikleri test edebilir


## Kısa Özet

- **Zcash Testnet**, geliştirme, test ve deneyler için güvenli bir deneme ortamıdır  
- Kullanım alanları: geliştirici testleri, düğüm testleri, borsa entegrasyonu, araştırma ve eğitim  
- **TAZ coin’leri** ZEC yerine kullanılır ve gerçek bir değeri yoktur  
- Testnet, özellikleri Mainnet’te canlıya almadan önce kullanılması açısından önemlidir

## İlgili sayfalar

- [Faucets](/using-zcash/faucets): TAZ edinebileceğiniz yer
- [Wallets](/using-zcash/wallets): Testnet desteği olan cüzdanlar
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Testnet için çalıştırılacak düğüm
- [Zcash Ağ Yükseltmeleri](/start-here/network-upgrades): Mainnet’ten önce test edilenler
