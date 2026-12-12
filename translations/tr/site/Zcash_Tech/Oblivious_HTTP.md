# Oblivious HTTP (OHTTP), Zcash Cüzdanlarında

Oblivious HTTP (OHTTP), hiçbir tarafın hem kim olduğunuzu hem de ne sorduğunuzu görmemesi için bir isteği aktarıcı üzerinden göndermeye yönelik IETF standardıdır ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)). ZODL, cüzdanınızın eşitlendiği sunuculardan IP adresinizi gizlemek için bunu kullanır. Android'ta, ZODL 3.20.0 sürümünden (Kasım 2026) bu yana varsayılan bağlantı budur.

## Kısaca

* Hafif cüzdan sunucusu korumalı işlemlerinizi okuyamaz, ancak IP adresinizi ve ne zaman etkin olduğunuzu görür (bkz. [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes)). OHTTP IP adresini bu tablodan çıkarır.
* Cüzdanınız her isteği **ağ geçidi** için şifreler ve **aktarıcı** üzerinden gönderir. Aktarıcı IP adresinizi görür, ancak isteği okuyamaz. Ağ geçidi isteği okur, ancak yalnızca aktarıcının adresini görür.
* Gizliliğiniz, aktarıcı ve ağ geçidi operatörlerinin kayıtlarını birleştirmemesine bağlıdır. ZODL tasarımında aktarıcıları bağımsız operatörler çalıştırır. 3.22.0 sürümünden bu yana uygulama, Private durumunu yalnızca kullanabileceği tüm aktarıcılar bağımsız listesinde yer aldığında etkin gösterir.
* ZODL'ta Android için **Private** (OHTTP), varsayılan bağlantı modudur. **Public** ve **Manual** diğer seçeneklerdir; Tor hâlâ kullanılabilir.
* Bu özellik cüzdanın kendi sunucu isteklerini, döviz kurlarını, takasları ve Flexa API çağrılarını kapsar. Özel sunucuları, Flexa web sayfalarını ve görsellerini ya da açtığınız bağlantıları kapsamaz.

## Hafif cüzdan neden buna ihtiyaç duyar?

Hafif cüzdan; kısa blokları, ağaç durumlarını ve ücret bilgilerini sunucudan ister, yayınlanmak üzere tamamlanmış işlemleri sunucuya iletir. Anahtarlarınız cihazınızda kalır ve sunucu korumalı tutarları veya memoları okuyamaz. Sunucunun öğrenebileceği bilgiler IP adresiniz ve etkinliğinizin zamanlamasıdır. [Zcash cüzdan uygulamasının tehdit modeli](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), IP adresini “kullanıcının gerçek kimliğine ulaşılmasına yol açabilecek” tanımlayıcı olarak belirtir.

Şimdiye kadar IP adresini gizlemenin başlıca yolu Tor idi. OHTTP, cüzdanın kendi bağlantısına yerleşik ikinci bir yol sunar.

## Nasıl çalışır?

ZODL'ın OHTTP kurulumu üç atlamadan oluşur:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

ZODL'ın Android 3.22.0 sürümünden (30 Kasım) bu yana her istek, ZODL'ın imzaladığı aktarıcı ağırlıkları kullanılarak seçilen birkaç bağımsız aktarıcıdan biri üzerinden gider. Bağımsız sayılan aktarıcıların listesi uygulamanın içine yazılmak yerine ZODL'ın paylaşılan uygulama yapılandırmasından (app-config 1.2.0; iOS uygulamasının kullandığı listenin aynısı) alınır. Bu liste yoksa veya hatalı biçimlendirilmişse uygulama hiçbir aktarıcıyı bağımsız saymaz ve Private seçeneğini sunmaz.

1. Cüzdan, ağ geçidinin açık anahtar yapılandırmasını alır ve imzasını doğrular (uygulamada sabitlenmiş, Ed25519 imzalı bir zarf). Yapılandırmayı aktarıcı üzerinden alır; bu başarısız olursa yedek olarak DNS-over-HTTPS sorgusu yapar.
2. İsteği Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) biçiminde kodlar ve HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) kullanarak ağ geçidinin anahtarıyla mühürler.
3. Aktarıcı, mühürlü isteği değiştirmeden iletir ve istemciyi tanımlayabilecek başlıkları kaldırır.
4. Ağ geçidi isteği açar, izin verilen hedeflerin sabit bir listesine göre denetler ve lightwalletd'a ya da izin verilen bir API'ye (döviz kurları, takaslar, Flexa) iletir. Yanıt yeniden mühürlenir ve aynı şekilde akış olarak geri gönderilir; böylece yalnızca cüzdanınız yanıtı okuyabilir.

ZODL mimari belgesine göre tarafların gördükleri:

| Taraf | Görür | Görmez |
|:--|:--|:--|
| Aktarıcı | IP adresinizi, zamanlamayı, mühürlü istek ve yanıtların boyutlarını | Ne istediğinizi veya hangi sunucunun yanıt verdiğini |
| Ağ geçidi | İstek ve yanıt içeriğini, zamanlamayı, boyutları, aktarıcının adresini | IP adresinizi |
| lightwalletd veya üçüncü taraf API | Ağ geçidinin ilettiği isteği, ağ geçidinin adresini | IP adresinizi, aktarıcıyı |

İstekler sabit boyut sınıflarına (4 KiB artışlarla; işlem gönderirken 16 veya 32 KiB) doldurulur; yanıtlar da doldurulur. Böylece aktarıcı boyutlardan daha az bilgi edinir. Ağ geçidi istemci adresi kaydetmez; aktarıcının istek kimliklerini ise yalnızca yeniden başlatmanın ardından aktarıcı kayıtlarıyla eşleştirilemeyecek biçimde kaydeder.

Ağ geçidi, istemci kitaplığı ve bir test aktarıcısı [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) içinde açık kaynaklıdır (Rust, AGPL-3.0).

## ZODL'ta kullanımı

ZODL'ın Android 3.20.0 sürümü sunucu ekranını (Ayarlar dişlisi, ardından **Gelişmiş Ayarlar**, sonra sunucu seçeneği) üç bağlantı moduna dönüştürdü:

| Mod | Ne yapar |
|:--|:--|
| **Private** | ZODL sunucularına OHTTP üzerinden bağlanır. Yeni cüzdanlar ve Otomatik sunucu seçimini kullanan cüzdanlar için varsayılandır |
| **Public** | En hızlı herkese açık sunucuya otomatik geçiş yapar. Tor'ı etkinleştirmediğiniz veya VPN kullanmadığınız sürece herkese açık sunucular IP adresinizi görebilir |
| **Manual** | Özel sunucu da dâhil olmak üzere seçtiğiniz bir sunucuya bağlanır. Güncellemeden önce ayarladığınız özel sunucu olduğu gibi kalır |

Özel aktarıcıya ulaşılamazsa ZODL kendiliğinden başka bağlantıya geçmez. Beklemeyi sürdürmenize veya herkese açık sunuculara geçmenize olanak tanıyan bir panel gösterir; IP adresinizi bu sunucularda gizlemek için Tor seçeneğini de sunar. Özel bağlantı yeniden kurulana kadar takaslar ve para birimi fiyatları duraklatılır. Bu panelden başka bağlantıya geçtiyseniz aktarıcı yeniden çalıştığında cüzdan otomatik olarak Private moduna döner. Bilerek seçtiğiniz Public veya Manual modu hiçbir zaman otomatik olarak değiştirilmez.

Public veya Manual modundaki cüzdanlarda, özel bağlantıyı öneren bir Ana ekran mesajı görünür. “Şimdi değil” seçeneği mesajı kalıcı olarak gizler.

ZODL iOS uygulaması, Ekim 2026'daki 3.17.1 sürümü itibarıyla özel bağlantıyı sunmuyordu; ancak ZODL iOS cüzdan SDK'sı zaten bir OHTTP istemcisi içeriyor. Özelliğin ne zaman geleceğini uygulamanın sürüm notlarından kontrol edin.

## OHTTP mı, Tor mi?

Her ikisi de IP adresinizi cüzdan sunucusundan gizler. Ancak farklı ödünleşimler sunarlar:

| | OHTTP (ZODL Private) | Tor |
|:--|:--|:--|
| Sizinle sunucu arasındaki atlama sayısı | Bir aktarıcı ve ağ geçidi | Gönüllüler tarafından işletilen üç Tor aktarıcısından oluşan bir devre |
| Gizli anlaşma yapmaması gerekenler | Aktarıcı operatörü ve ağ geçidi operatörü olarak ZODL | Devrenizin giriş ve çıkış aktarıcıları |
| Hız | Yola bir ek atlama ekler | Daha yavaştır: soğan yönlendirme gecikme ekler ve eşitleme daha uzun sürer |
| Sunucular | Yalnızca ZODL sunucuları | Kendi sunucunuz veya özel bir sunucu dâhil herhangi bir sunucu |
| Sunucu operatörünün öğrenebildikleri | İstekleriniz (ağ geçidi üzerinden), IP adresiniz değil | İstekleriniz, IP adresiniz değil |

Hiçbiri, isteği yanıtlayandan ne istediğinizi gizlemez. [özel bilgi erişimi](/zcash-tech/private-information-retrieval) araştırmaları bu sorunu ele alır. İstekleriniz konusunda ZODL ağ geçidine güvenmek istemiyorsanız Manual modunu Tor ile kullanın veya [kendi sunucunuzu çalıştırın](/zcash-tech/lightwallet-nodes).

## Sık Yapılan Hatalar

**OHTTP’ün her şeyi gizlediğini düşünmek.** Sunuculardan IP adresinizi gizler. ZODL’ün ağ geçidi, cüzdanınızın hangi kompakt blokları ve işlemleri istediğini görmeye devam eder; röle de IP adresinizin kendisiyle iletişim kurduğunu, ne zaman kurduğunu ve ne kadar veri aktardığını görür.

**Özel sunucuları kapsadığını varsaymak.** Manual modundaki özel sunucuya, Tor'ı etkinleştirmediğiniz sürece doğrudan bağlanılır. Sunucu ekranında sunucu “Özel · gizli değil” olarak işaretlenir.

**Uygulamadaki her şeyi kapsadığını varsaymak.** Flexa web sayfaları ve görselleri ile açtığınız bağlantılar doğrudan yüklenir. ZODL, özel bağlantı üzerinden Flexa sayfalarını açmadan önce sorar ve Flexa görsellerini bu bağlantı üzerinden indirmez.

**Aktarıcı ile ağ geçidinin ilişkilendirilemeyeceğini varsaymak.** OHTTP güvencesi, iki operatör kayıtlarını birleştirmediği sürece geçerlidir. ZODL mimari belgesinde açıkça belirtildiği gibi, iş birliği yapan operatörlerin zamanlama ve boyutları ilişkilendirmesi, OHTTP tarafından ele alınan bir konu değildir.

## İlgili Sayfalar

* [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes): Hafif cüzdan sunucusunun ne yaptığı, neleri görebildiği ve sunucuların nasıl değiştirileceği
* [Zcash Payment İşlemlerinizi Kimler Görebilir](/start-here/who-can-see-your-zcash-payment): ağ gizliliğine başlangıç düzeyinde bakış
* [Özel bilgi erişimi](/zcash-tech/private-information-retrieval): cüzdanın hangi verileri istediğini gizlemeye yönelik araştırmalar
* [ZODL](/zcash-organizations/zodl): cüzdanın arkasındaki kuruluş

## Daha fazla bilgiyi nereden edinebilirim?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [zodl-ohttp deposu](https://github.com/zodl-inc/zodl-ohttp) ve [mimari belgesi](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL için Androiddeğişiklik günlüğü](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Son güncelleme:** Kasım 2026
