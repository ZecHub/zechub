<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Keystone Zodl (önceden Zashi) Kullanım Kılavuzu

> Korumalı ZEC varlıklarınızı soğuk depolamada tutun: Keystone donanım cüzdanını Zodl uygulamasıyla eşleştirin (önceden Zashi olarak biliniyordu, Şubat 2026'da yeniden markalandı) ve işlemleri QR koduyla imzalayın.

## Kısaca

* Keystone 3 Pro (veya Keystone 3), Cypherpunk ürün yazılımıyla Zodl için çevrimdışı imzalayıcı olarak çalışır; böylece korumalı ZEC varlıklar soğuk depolamada kalabilir.
* NU7 ağ yükseltmesinden (5 Kasım 2026) bu yana Keystone cihazının Zcash işlemlerini imzalayabilmesi için **3.2.2 veya daha yeni** ürün yazılımı gerekir. Cihazı bu tarihten önce kurduysanız, bir sonraki gönderiminizden önce güncelleyin.
* Başlamadan önce: pil seviyesi %20'nin üzerinde olmalı; ürün yazılımı güncellemeleri için USB kablosunu (veya FAT32 MicroSD kartını) ve telefonunuzda Zodl uygulamasını hazır bulundurun.
* Cihazı önce Keystone web sitesinde doğrulayın. Bu, cihazın taşıma sırasında kurcalanmadığını kontrol eder.
* Cüzdanı Keystone üzerinde oluşturun ve 24 kelimelik kurtarma ifadesini çevrimdışı olarak not edin. Bu ifade hiçbir zaman Zodl'a girilmez.
* Bağlanmak için: Keystone üzerinde "..." > Yazılım Cüzdanını Bağla > Zodl seçeneklerine dokunun; ardından Zodl içinde Donanım Cüzdanını Bağla seçeneğine dokunup QR kodunu tarayın.
* Zodl her işlemi oluşturur; siz işlemi onaylar ve QR kodlarını karşılıklı tarayarak Keystone ekranında imzalarsınız.

## Temel Açıklama

Donanım cüzdanı, harcama anahtarlarınızı internete hiç bağlanmayan ayrı bir cihazda tutar. Keystone çevrimdışı çalışır: telefonunuzla yalnızca QR kodları üzerinden iletişim kurar; Bluetooth veya USB kullanmaz.

Bu düzende Zodl “izleme” tarafıdır. Zcash ağıyla eşitlenir, korumalı bakiyenizi gösterir ve işlemleri hazırlar. Keystone kurtarma ifadesini saklar ve işlemleri imzalar. Güvenliği ihlal edilmiş bir telefon bakiyenizi görebilir; ancak Keystone üzerinde onay verilmeden fonlarınızı hareket ettiremez.

Ağ yükseltmesinden sonra telefon uygulamasını güncellemek yeterli olmaz: Keystone da belirli bir ağ yükseltmesi için imza atacak şekilde güncellenmelidir. NU7 5 Kasım 2026'da etkinleştirildikten sonra kullanıcılar, Keystone cihazlarının artık Zcash işlemlerini imzalayamadığını bildirdi ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Ürün yazılımı [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 Kasım 2026, Web3 ve Cypherpunk), cihazın Zcash kodunu NU7 sürüm kitaplıklarına taşıyarak bu sorunu giderdi. Cypherpunk ürün yazılımında ayrıca 3.1.4 sürümünden (Ekim 2026) bu yana Zcash korumalı adres doğrulaması bulunuyor: cihaz, birleşik bir adresin kendi cüzdanına ait olup olmadığını kontrol ediyor.

Aşağıdaki adımlar, cihazı hazırlama, doğrulama, ürün yazılımını güncelleme, cüzdanı oluşturma ve Zodl'e bağlama süreçlerini kapsar.

## Genel Bakış

Twitter Kılavuzu:  => [Zodl (önceden Zashi) x Keystone Donanım Cüzdanı Entegrasyonu Twitter Kılavuzu](https://x.com/zashi_app/status/1869793574880973144) 

Bu entegrasyon, korumalı ZEC varlıkların soğuk depolamada tutulmasını sağlayarak Zcash kullanım kolaylığında önemli bir gelişme sunuyor. Zcash topluluğu geçmişte diğer donanım cüzdanı platformlarında aksaklıklarla karşılaştı; ancak Keystone, sınırları zorlamak ve Electric Coin Company ile birlikte yenilik yapmak isteyen işbirlikçi bir ortak olarak öne çıktı. Keystone ekibi, kendi çalışmalarını desteklemek için ZCG hibesi aldı.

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
[Keystone 3 Pro veya Keystone 3 Sipariş Edin ve Teslim Alın](https://keyst.one) 

Pil Seviyesi: Keystone cihazınızın pil seviyesinin %20'nin üzerinde olduğundan emin olun.

USB Kablosu veya SD Kart:

- Ürün yazılımı güncellemesi için USB kablosu (kutuda bulunur).
- Yükseltmeler için Micro SD kart (1 TB'dan küçük; ayrıca satın alınır).

Doğrulama ve ürün yazılımı güncellemesi için Keystone'un resmi web sitesine erişim.

Mobil cihazınıza Zodl uygulamasını kurun.

## [Adım Adım Kılavuz (Keystone Cihazı)](https://keyst.one/get-started) 


**Dil Seçimi**

- **Cihaz Doğrulama (QR ile):** Cihaz doğrulaması, taşıma sırasında olası müdahaleleri tespit etmek, tedarik zinciri saldırılarını önlemek ve yüklü ürün yazılımının güvenliğini sağlamak açısından kritik öneme sahiptir.
  - Keystone web sitesindeki Cihaz Doğrulama sayfasını ziyaret edin.
  - Resmi web sitesinde QR Kodunu Tara'ya tıklayın.
  - Web sitesinde gösterilen QR kodunu taramak için Keystone kamerasını kullanın.
  - Keystone ekranında bir doğrulama kodu görünür.
  - Doğrulama işlemini tamamlamak için bu kodu web sitesine girin.

- **Ürün Yazılımı Güncellemesi:**
  - Zcash için 3.2.2 veya daha yeni bir sürümü yükleyin. Eski ürün yazılımları, NU7'den bu yana işlemleri imzalayamıyor (yukarıya bakın).
  - MicroSD kartıyla güncelleme
    - Keystone cüzdanınızın pilinin en az %20 dolu olduğundan emin olun.
    - SD kartı bilgisayarınıza takın ve FAT32 olarak biçimlendirin.
    - En yeni Cypherpunk ürün yazılımı sürümünü [Keystone Ürün Yazılımı Güncellemesi sayfasından](https://keyst.one/firmware) indirin ve keystone3.bin dosyasını MicroSD kartınızın kök dizinine kaydedin.
    - Ürün yazılımının bulunduğu SD kartı Keystone cüzdanınıza takın.
    - Keystone cüzdanınızdaki “Yükselt” seçeneğine gidin ve güncelleme işlemini başlatmak için ekrandaki talimatları izleyin.
  - **USB Kablosuyla Güncelleme**
    - Ürün yazılımı sürümünüz 1.0.4'ün altındaysa, USB güncellemelerine geçmeden önce MicroSD kartıyla ilk güncellemeyi yapmanız gerekir.
    - Keystone cüzdanınızın pilinin en az %20 dolu olduğundan emin olun.
    - USB üzerinden seçeneğine dokunun ve USB kablosuyla Keystone cüzdanınızı bilgisayarınıza bağlayın. [Onayla] seçeneğine dokunarak Keystone cüzdanınıza USB erişim izni verin; aksi takdirde cihaz yalnızca şarj etmeye izin verebilir.
    - Bilgisayarınızın web tarayıcısını açıp [Keystone Ürün Yazılımı Güncellemesi sayfasına](https://keyst.one/firmware) gidin.
    - Güncelleme sayfasında Güncellemeyi Yükle düğmesine tıklayın ve en yeni ürün yazılımını yüklemek için verilen talimatları izleyin.
- **Cüzdan Oluşturma:**
    - Güvenli Parola: Cüzdanınızı korumak için güçlü bir PIN veya parola seçin.
    - Cüzdanınıza Ad Verin (İsteğe Bağlı): Kolayca tanıyabilmek için cüzdanınıza isteğe bağlı olarak bir ad verin veya bu adımı atlayın.
    - İlk kez cüzdan kuruyorsanız Yeni Cüzdan Oluştur'u seçin.
    - Cihazınız 24 kelimelik bir kurtarma ifadesi oluşturur.
    - Bu kurtarma ifadesini not edip güvenli bir yerde saklayın.
    - Ekranda gösterilen kelimeleri doğru sırayla doğrulayarak kurtarma ifadesini onaylayın.
- **Zodl + Keystone Cüzdanını Bağlama:**
    - Keystone cihazında: Ana sayfada … seçeneğine dokunun.
    - Yazılım Cüzdanını Bağla'ya dokunup Zodl seçeneğini seçin. Zodl ile bağlantı için QR kodu görünür.
    - Zodl uygulamasında: Zodl açılır menüsüne (ekranın sol üstünde) dokunun.
    - Donanım Cüzdanını Bağla'ya dokunun.
    - Taramaya Hazır'a dokunun.
    - Keystone cihazında gösterilen QR kodunu tarayın.
    - Zodl uygulamasında: Görüntülenen hesaba dokunarak Keystone cüzdan hesabını onaylayın.
    - Ekranın altındaki Bağlan'a dokunun.


## Ek Yardım

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Keystone Donanım Cüzdanını Zodl'e Bağlama"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Giden Bir İşlemi Keystone ile İmzalama"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
