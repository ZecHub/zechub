# Zcash Testnet

## Kısaca

- **Testnet**, Mainnet ile aynı kurallara sahip, yazılımları ve ağ yükseltmelerini para riske atmadan denemek için kullanılan ayrı bir Zcash blokzincirdir.
- Coin’lerine **TAZ** denir. Bunların değeri yoktur ve ZEC ile takas edilemezler.
- Yükseltmeler, Mainnet’te etkinleştirilmeden önce Testnet’te test edilir.
- TAZ almak için Testnet cüzdanına veya düğümüne ve bir faucet’e ihtiyacınız vardır. [Zkool](/using-zcash/wallets) ve Zingo!, Cüzdanlar sayfasında Testnet desteğini listeler.
- Gerçek ZEC’i Testnet adresine göndermeyin. İki ağ birbirinden ayrıdır.

## Zcash Testnet Nedir?

**Zcash Testnet**, gerçek Zcash ana ağına (Mainnet) paralel bir blokzincirdir ve protokolü, kuralları ve işlem mantığını aynen kopyalar; ancak iki temel farkı vardır:

1. **Coin’lerin gerçek parasal değeri yoktur**; bunlara ZEC değil, **TAZ** denir ve yalnızca test amacıyla kullanılırlar.  
2. **Ağ yükseltmeleri, araçlar ve yazılımlar**, gerçek Zcash blokzincirinde devreye alınmadan önce burada test edilir.  

Başka bir deyişle Testnet, geliştiricilerin, denetçilerin ve uygulama geliştirenlerin gerçek parayı riske atmadan fikirleri deneyebildiği bir **deneme alanı veya deney ortamı** gibidir.


## Testnet Neden Var?

Testnet, blokzincir geliştirme için çok önemlidir; çünkü Zcash gibi **gerçek blokzincirler değiştirilemez**. İşlemler ana ağda onaylandıktan sonra geri alınamazlar. Testnet, özellikleri Mainnet’te devreye almadan önce denemek, test etmek ve hatalarını ayıklamak için **güvenli bir kopya** sunar.

### Testnet’in Kullanım Alanları

#### 1. Yazılım Geliştirme ve Entegrasyon

Cüzdan, borsa, madencilik yazılımı veya gizlilik araçları geliştiren geliştiriciler bunları Testnet’te güvenle test edebilir. Yapılabilecekler arasında şunlar vardır:

- İşlem gönderme ve alma  
- Sıfır değerli TAZ coin’leriyle yeni bloklar kazma  
- Kullanıcı arayüzleri ve API’ler oluşturma  
- İşlem gizliliği özelliklerini test etme (şeffaf ve korumalı)  

**Örnek:**  
[`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) gibi araçlar, işlem oluşturmak ve Zcash korumalı varlık işlevlerini test etmek için Testnet’i kullanır.  

**Gerçek yaşam senaryosu:**  
Bir cüzdan geliştiricisi, Mainnet’te kullanıma sunmadan önce yazılımını bir Testnet RPC uç noktasına bağlayıp adres oluşturma, korumalı işlem gönderme ve bakiyeleri doğrulama adımlarının tamamını deneyebilir.

#### 2. Ağ Yükseltmelerini Test Etme

Zcash, temel protokolünü düzenli aralıklarla yükseltir (örneğin NU6.3, Ironwood ve NU7). Testnet, yeni yükseltmeleri **Mainnet’ten önce** etkinleştirerek geliştiricilerin ve topluluğun hataları belirleyip düzeltmesine olanak tanır.

**Örnek:**  
Yeni bir konsensüs kuralı veya işlem türü önce Testnet’e alınır. Başarılı testlerin ardından önceden belirlenmiş bir blok yüksekliğinde Mainnet’te etkinleştirilir.

#### 3. Düğüm Uygulamalarını Test Etme

Zcash’in bakımı yapılan düğümü **Zebra**’dır (Zcash Foundation tarafından bakımı yapılan Rust tabanlı düğüm), bakımı yapılan cüzdanı ise [Zallet](https://github.com/zcash/zallet)’dir. İlk düğüm uygulaması olan `zcashd`, 18 Temmuz 2026’da otomatik destek sonu durdurmasına ulaştı ve artık bakımı yapılmıyor. [zcashd’den Zebra ve Zallet’e geçiş kılavuzuna bakın](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). Testnet, düğümlerin gerçek koşullarda ve mali risk olmadan test edilmesini sağlar.

Düğüm geliştiricileri şunları yapabilir:

- Blok yayılımını doğrulama  
- RPC arayüzlerini test etme  
- Düğümlerin yük altındaki davranışını gözlemleme  
- Madencilik yazılımlarının etkileşimlerini test etme  

#### 4. Öğrenme ve Eğitim

Yeni başlayanlar madencilik, korumalı işlemler oluşturma ve Birleşik Adresleri kullanma gibi Zcash özelliklerini öğrenebilir.  
Topluluk eğitimleri ve belgeleri, **Testnet faucet’lerine, gezginlerine ve kılavuzlarına** erişim sağlar.


## Testnet’in Gerçek Kullanım Alanları

### 1. Geliştirici Testleri (Cüzdan / Uygulama)

- Zcash Testnet’e bağlanın  
- Faucet’ten TAZ isteyin  
- Korumalı işlemler gönderin  
- Gizliliği ve kullanıcı arayüzünün kararlılığını doğrulayın  

Hata yapılsa bile gerçek ZEC kaybedilmez.

### 2. Borsa Entegrasyonu Testleri

- Bir Testnet düğümü çalıştırın  
- İşlemleri işlemek için Zebrad JSON-RPC uç noktalarını kullanın  
- Otomatik yatırma/çekme mantığını test edin  

Bu, güvenli üretim kodu sağlar ve mali kayıpları önler.

### 3. Madencilik Kurulumu Denemeleri

- Madencilik şablonlarını kullanın  
- Blok doğrulamayı test edin  
- Madencilik ödüllerini gözlemleyin (yalnızca TAZ)  
- Madencilik performansını ayarlayın  

Mainnet’e geçerken hizmet kesintilerini veya gelir kayıplarını önler.

### 4. Akademik / Protokol Araştırmaları

Araştırmacılar, Testnet’i kullanarak **durumsuz doğrulama**, **sıfır bilgi kanıtı optimizasyonu** veya diğer protokol deneyleri gibi yenilikleri test edebilir.  
İleri düzey kullanıcılar, özel deneyler için **özel Testnet’ler veya regtest ortamları** da çalıştırabilir.


## Mainnet ve Testnet Arasındaki Temel Farklar

| Özellik               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Coin’lerin değeri        | Gerçek ZEC         | TAZ (parasal değeri yoktur)  |
| Risk                  | Mali risk   | Test için güvenli         |
| Protokol yükseltmeleri     | Üretim       | Erken etkinleştirme         |
| Madencilik ödülleri        | Gerçek ihracı    | Yalnızca test ödülü         |
| Ağın kullanım amacı       | Canlı işlemler| Test ve geliştirme  |

## Yaygın Yanlış Anlamalar

- **Testnet coin’leri bir değer taşır** -> Yanlış, TAZ sıfır değere sahiptir.  
- **Testnet coin’lerini kaybetmek önemlidir** -> Yanlış, gerçek bir değer kaybı olmaz.  
- **Testnet ve Mainnet aynıdır** -> Yanlış. Testnet sıfırlanabilir ve Mainnet gibi ekonomik güvenceye sahip değildir.

---

## TAZ Nedir?

**TAZ**, Zcash coin’lerinin Testnet sürümüdür:  

- Gerçek para değildir; ZEC veya itibari para ile takas edilemez  
- Test, geliştirme ve öğrenme amacıyla kullanılır  
- Tüm Zcash kurallarına uyar: gönderilebilir, kazılabilir ve korumalı adreslerde kullanılabilir  

**Örnek:**  
Bir geliştirici, gerçek ZEC’i riske atmadan bir cüzdan özelliğini test etmek için bir Testnet adresinden diğerine 100 TAZ gönderebilir.  

TAZ’i **Zcash Testnet için “oyun parası”** olarak düşünebilirsiniz.


## Faucet’ler Nedir?

Bir **faucet**, test için ücretsiz TAZ coin’leri veren bir hizmettir:

- Genellikle web siteleri veya API’lerdir  
- Kullanıcılar bir Testnet adresi verir; faucet az miktarda TAZ gönderir  
- TAZ’i elle kazma ihtiyacını ortadan kaldırır  

**Örnek:**  
1. Bir Testnet faucet’ini ziyaret edin (ör. [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Testnet adresinizi girin  
3. TAZ isteyin  
4. İşlem onaylandıktan sonra TAZ alın ve teste başlayın  

Faucet’ler açılıp kapanabilir. [Faucets](/using-zcash/faucets) sayfasında wiki’nin bildiği faucet’ler listelenir.

**Neden önemli:**  
- ZEC’i riske atmadan güvenli test olanağı  
- Yeni başlayanlar ve geliştiriciler için erişilebilirlik  
- Cüzdanlar, borsalar ve uygulamalar için hızlı prototip oluşturma



## Zkool ve Zingo! Cüzdanları

### Zkool

- İleri düzey Zcash kullanıcılarına yönelik çok hesaplı cüzdan  
- Kurtarma ifadelerini, görüntüleme anahtarlarını, şeffaf ve korumalı adresleri destekler  
- Tam düğümler veya hafif cüzdan sunucuları üzerinden Mainnet’e, Testnet’e veya Regtest’e bağlanabilir

### Zingo!

- Gizlilik ve kullanım kolaylığına odaklanan mobil cüzdan  
- Korumalı ve birleşik adresleri destekler  
- [Wallets](/using-zcash/wallets) sayfasında Testnet desteğini listeler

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
- Ağ değiştirirken cüzdan yeniden başlatılabilir  
- Mainnet ZEC hesapları etkilenmez  
- İstenirse bir Testnet hafif cüzdan sunucusu kullanın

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


Etkinleştirildikten sonra cüzdanlar TAZ gönderebilir ve alabilir, korumalı işlemleri test edebilir ve güvenle deneyler yapabilir.


## Testnet’i Etkinleştirdikten Sonra

- İşlemler Mainnet’teki gibi çalışır ancak **TAZ’in değeri sıfırdır**  
- Korumalı işlemler, birden fazla adres ve gizlilik özellikleri test edilebilir  
- Geliştiriciler gerçek ZEC’i riske atmadan özelliklerdeki hataları ayıklayıp test edebilir


## Kısa Özet

- **Zcash Testnet**, geliştirme, test ve deneyler için güvenli bir deneme ortamıdır  
- Kullanım alanları: geliştirici testleri, düğüm testleri, borsa entegrasyonu, araştırma ve eğitim  
- **TAZ coin’leri**, ZEC yerine kullanılır ve gerçek bir değer taşımaz  
- Özellikleri Mainnet’te kullanıma sunmadan önce Testnet’te test etmek şarttır

## İlgili sayfalar

- [Faucets](/using-zcash/faucets): TAZ alabileceğiniz yer
- [Wallets](/using-zcash/wallets): Testnet desteği olan cüzdanlar
- [Zebra Full Node](/zcash-tech/zebra-full-node): Testnet için çalıştırılacak düğüm
- [Zcash Network Upgrades](/start-here/network-upgrades): Mainnet’ten önce test edilenler
