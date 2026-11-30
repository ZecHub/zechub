<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Keystone Zodl (eski adıyla Zashi) Kullanım Kılavuzu

> Korumalı ZEC soğuk depolamada tutun: Keystone donanım cüzdanını, Zodl uygulamasıyla eşleştirin (eski adıyla Zashi, Şubat 2026'da yeniden markalandı) ve işlemleri QR koduyla imzalayın.

## Kısaca

* Cypherpunk ürün yazılımına sahip Keystone 3 Pro (veya Keystone 3), Zodl için çevrimdışı imzalayıcı olarak çalışır; böylece korumalı (shielded) ZEC soğuk depolamada kalabilir.
* NU7 ağ yükseltmesinden (network upgrade) (5 Kasım 2026) bu yana, Keystone'nın Zcash işlemlerini (transactions) imzalayabilmesi için **3.2.2 veya daha yeni** ürün yazılımına sahip olması gerekir. Daha önce kurulum yaptıysanız bir sonraki gönderiminizden önce cihazı güncelleyin.
* Başlamadan önce: pil seviyesi %20'nin üzerinde olmalı, ürün yazılımı güncellemeleri için USB kablonuz (veya FAT32 MicroSD kartınız) ve telefonunuzda Zodl uygulaması olmalı.
* Önce cihazı Keystone web sitesinde doğrulayın. Böylece cihazın nakliye sırasında kurcalanmadığını kontrol edebilirsiniz.
* Cüzdanı (wallet) Keystone üzerinde oluşturun ve 24 kelimelik kurtarma ifadesini (seed phrase) çevrimdışı olarak not edin. Bu ifade hiçbir zaman Zodl içine girilmez.
* Bağlanmak için: Keystone uygulamasında “...” > Yazılım Cüzdanını Bağla > Zodl öğesine dokunun; ardından Zodl uygulamasında Donanım Cüzdanını Bağla öğesine dokunup QR kodunu tarayın.
* Zodl her işlemi oluşturur; siz de QR kodlarını karşılıklı taratarak işlemi Keystone ekranında onaylayıp imzalarsınız.

## Temel Açıklama

Donanım cüzdanı, harcama anahtarlarınızı internete hiç bağlanmayan ayrı bir cihazda saklar. Keystone çevrimdışı çalışır: telefonunuzla Bluetooth veya USB üzerinden değil, yalnızca QR kodları aracılığıyla iletişim kurar.

Bu düzende Zodl “izleme” tarafıdır. Zcash ağıyla eşitlenir, korumalı bakiyenizi gösterir ve işlemleri hazırlar. Keystone kurtarma ifadesini saklar ve işlemleri imzalar. Güvenliği ihlal edilmiş bir telefon bakiyenizi görebilir, ancak Keystone üzerindeki onayınız olmadan paranızı taşıyamaz.

Ağ yükseltmesinden (network upgrade) sonra telefon uygulamasını güncellemek yeterli değildir: Keystone da belirli bir yükseltme için imza atar. NU7 5 Kasım 2026’da etkinleştirildikten sonra kullanıcılar, Keystone cihazlarının artık Zcash işlemlerini imzalayamadığını bildirdi ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Ürün yazılımı (firmware) [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 Kasım 2026, Web3 ve Cypherpunk), cihazın Zcash kodunu NU7 sürüm kütüphanelerine taşıyarak bu sorunu çözdü. Cypherpunk ürün yazılımı ayrıca 3.1.4 sürümünden (Ekim 2026) bu yana Zcash korumalı adres doğrulamasına sahiptir: cihaz, birleşik bir adresin kendi cüzdanına ait olup olmadığını kontrol eder.

Aşağıdaki adımlarda cihazı hazırlama, doğrulama, ürün yazılımını güncelleme, cüzdanı oluşturma ve Zodl uygulamasına bağlama işlemleri ele alınmaktadır.

## Genel Bakış

Twitter Kılavuzu:  => [Zodl (eski adıyla Zashi) x Keystone Donanım Cüzdanı Entegrasyonu Twitter Kılavuzu](https://x.com/zashi_app/status/1869793574880973144) 

Bu entegrasyon, korumalı ZEC varlıkların soğuk depolamada saklanmasını sağlayarak Zcash kullanılabilirliğinde önemli bir gelişmeye işaret ediyor. Zcash topluluğu geçmişte diğer donanım cüzdanı platformlarıyla ilgili aksaklıklar yaşadı; ancak Keystone, sınırları zorlamaya ve Electric Coin Company ile birlikte yenilik yapmaya istekli bir iş ortağı olarak öne çıktı. Keystone ekibine, çalışmanın kendi taraflarını desteklemek için bir ZCG hibesi verildi.

## Keystone X Zodl Eğitimi

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl Eğitimi"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Hazırlık
[Keystone 3 Pro veya Keystone 3](https://keyst.one) sipariş edin ve teslim alın

Pil Seviyesi: Keystone cihazınızın pil seviyesinin %20'nin üzerinde olduğundan emin olun.

USB Kablosu veya SD Kart:

- Ürün yazılımı güncellemesi için USB kablosu (dahildir).
- Yükseltmeler için Micro SD kart (1 TB'tan küçük; ayrıca satın alınır).

Doğrulama ve ürün yazılımı güncellemesi için Keystone'un resmi web sitesine erişim.

Mobil cihazınızda Zodl uygulamasının kurulumu.

## [Adım Adım Kılavuz (Keystone Cihazı)](https://keyst.one/get-started)


**Dilinizi Seçin**

- **Cihaz Doğrulaması (QR ile):** Cihaz doğrulaması, nakliye sırasında olası kurcalamaları tespit etmek, tedarik zinciri saldırılarını önlemek ve yüklü ürün yazılımının güvenliğini sağlamak açısından çok önemlidir.
  - Keystone web sitesindeki Cihaz Doğrulama sayfasını ziyaret edin.
  - Resmi web sitesinde QR Kodunu Tara öğesine tıklayın.
  - Web sitesinde gösterilen QR kodunu Keystone kameranızla tarayın.
  - Keystone ekranınızda bir doğrulama kodu görünür.
  - Doğrulama işlemini tamamlamak için bu kodu web sitesine girin.

- **Bellenim Güncellemesi (Firmware Update):**
  - Zcash için 3.2.2 veya daha yeni bir sürüm yükleyin. Eski bellenimler, NU7 tarihinden bu yana işlemleri (transactions) imzalayamaz (yukarıya bakın).
  - MicroSD kart aracılığıyla güncelleme
    - Keystone cüzdanınızın (wallet) en az %20 pil şarjı olduğundan emin olun.
    - SD kartı bilgisayarınıza takın ve FAT32 olarak biçimlendirin.
    - En yeni Cypherpunk bellenim sürümünü [Keystone Firmware Update sayfasından](https://keyst.one/firmware) indirin ve keystone3.bin dosyasını MicroSD kartınızın kök dizinine kaydedin.
    - Bellenimi içeren SD kartı Keystone cüzdanınıza yerleştirin.
    - Keystone cüzdanınızdaki “Upgrade” seçeneğine erişin, ardından güncelleme işlemini başlatmak için ekrandaki talimatları izleyin.
  - **USB Kablosu Aracılığıyla Güncelleme**
    - Bellenim sürümünüz 1.0.4’ün altındaysa, USB güncellemelerine devam edebilmeniz için önce MicroSD kart kullanarak ilk güncellemeyi gerçekleştirmeniz gerekir.
    - Keystone cüzdanınızın en az %20 pil şarjı olduğundan emin olun.
    - “via USB” seçeneğine dokunun ve USB kablosunu kullanarak Keystone cüzdanınızı bilgisayarınıza bağlayın. Aksi hâlde yalnızca şarj etmeye izin verebileceğinden, [Approve] seçeneğine dokunarak Keystone cüzdanınıza USB erişimi verin.
    - Bilgisayarınızın web tarayıcısını açın ve [Keystone Firmware Update sayfasına](https://keyst.one/firmware) gidin
    - Güncelleme sayfasında Install Update düğmesine tıklayın ve en yeni bellenimi yüklemek için verilen talimatları izleyin.
- **Cüzdan Oluşturma:**
    - Güvenli Parola: Cüzdanınızı korumak için güçlü bir PIN veya parola seçin.
    - Cüzdanınızı Adlandırın (İsteğe Bağlı): Kolayca tanımlamak için cüzdanınıza isteğe bağlı olarak bir ad verin veya bu adımı atlayın.
    - İlk kez bir cüzdan kuruyorsanız Create New Wallet seçeneğini belirleyin.
    - Cihazınız 24 kelimelik bir kurtarma ifadesi (seed phrase) oluşturacaktır.
    - Bu kurtarma ifadesini yazın ve güvenli bir yerde saklayın.
    - Ekranda gösterildiği şekilde kelimeleri doğru sırayla doğrulayarak kurtarma ifadesini onaylayın.
- **Zodl + Keystone Cüzdanını Bağlama:**
    - Keystone cihazında: Ana sayfadaki … seçeneğine dokunun
    - Connect Software Wallet seçeneğine dokunun ve Zodl öğesini seçin. Zodl bağlantısı için QR kodu görünecektir.
    - Zodl Uygulamasında: Zodl açılır menüsüne dokunun (ekranın sol üst köşesinde)
    - Connect Hardware Wallet seçeneğine dokunun
    - Ready to Scan seçeneğine dokunun
    - Keystone cihazında görüntülenen QR kodunu tarayın
    - Zodl Uygulamasında: Görüntülenen hesaba dokunarak Keystone Cüzdan Hesabını onaylayın
    - Ekranın altındaki Connect seçeneğine dokunun

## Ek Yardım

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Keystone Donanım Cüzdanını Zodl uygulamasına bağlama"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Keystone ile giden bir işlemi imzalama"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
