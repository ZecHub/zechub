# Zcash soğuk saklama: Cupcake ve LeekWallet

## Kısaca

- QR koduyla çalışan bir kurulum için Cupcake yüklü, internete bağlanmayan özel bir telefon ve Cake Wallet yüklü ikinci bir cihaz kullanın.
- LeekWallet Zcash'ı testnet projesi olarak kurun. Android yardımcı uygulaması USB veya Bluetooth üzerinden eşleşir ve deneysel QR imzalama sunar.
- Kurtarma kelimelerinizi çevrimdışı yedekleyin ve her iki kuruluma güvenmeden önce geri yükleme işlemini prova edin.

Soğuk saklama, ZEC harcayabilen anahtarları ayrı bir cihazda tutar. Çevrimiçi cüzdan bakiyenizi kontrol eder ve işlemleri hazırlar. Çevrimiçi cüzdan işlemi ağa yayınlamadan önce her harcamayı imzalayan cihazda inceleyip onaylarsınız.

| İmzalayan | Çevrimiçi yardımcı | Hangi kurulumu kullanmalı |
| --- | --- | --- |
| Özel bir Android telefonda veya iPhone'da Cupcake | Android, iPhone veya iPad'de Cake Wallet | Yedek telefonla QR kodu kullanan kurulum. Cupcake 1.2.0 ve Cake Wallet 6.5.4 veya daha yenisi gerekir. [Desteklenen sürümler](https://docs.cakewallet.com/cupcake/zcash) |
| ESP32-S3 CAM kartında LeekWallet Zcash | Projenin LeekWallet Zcash Android çatallaması | Öğrenme ve testnet için deneysel bir derleme. QR imzalamayı denemeden önce belgelenen kurulum USB veya Bluetooth üzerinden eşleşir. |

Yardımcı uygulama, işlemlerinizi bulabilmesi ve alma adresleri oluşturabilmesi için bir görüntüleme anahtarı alır. Bu anahtarı edinen herkes cüzdan etkinliğinizi öğrenebilir. Ödeme yapacak kişiye bir alma adresi verin. Eşleştirme QR kodunu ve görüntüleme anahtarını gizli tutun. [Zcash birleşik görüntüleme anahtarları](https://zips.z.cash/zip-0316)

## Cupcake'ı kurun

### Çevrimdışı telefonda cüzdan oluşturun

1. Cupcake'ı resmi sitesinden, kamerası çalışan ve desteklenen bir işletim sistemi kullanan özel bir telefona yükleyin. Cake Wallet'i farklı bir cihaza yükleyin. Cupcake yüklendikten sonra, imzalayan cihazın SIM kartı varsa çıkarın, uçak modunu açın ve Wi-Fi ile Bluetooth'ın kapalı olduğunu doğrulayın. Bu noktadan sonra telefonu çevrimdışı tutun. [Cupcake indirmeler](https://cupcakewallet.com/) · [Cake Wallet sürümler](https://github.com/cake-tech/cake_wallet/releases)
2. Cupcake'da **Zcash (ZEC)** seçeneğini seçin ve **Yeni cüzdan oluştur**'u seçin. Bir PIN veya parola belirleyin ve gösterilen 12 kurtarma kelimelerini sırasıyla yazın. Uygulamanın yedekleme kontrolünü tamamlayın. Kelimeleri güvenli bir yerde çevrimdışı saklayın. Fotoğraf, bulut notu veya sohbet kopyası harcama anahtarlarınızı çevrimiçi bir sisteme taşır. [Cupcake kurulum](https://docs.cakewallet.com/cupcake/getting-started)
3. Yedekleyip geri yüklemek için bir planınız yoksa seed parolası ayarını kapalı tutun. Açarsanız kurtarma için kelimelerin yanı sıra büyük-küçük harf duyarlı parolanın da aynısı gerekir. Cihaz PIN'i uygulamanın kilidini açar. Daha sonra yararlı bir tarama tarihi belirleyebilmek için kurtarma bilgilerinin yanına yaklaşık oluşturma tarihini de yazın. [Cupcake Zcash seçenekler](https://docs.cakewallet.com/cupcake/zcash)

### Cake Wallet'ı bağlayın ve ZEC alın

1. Cupcake menüsünde **Cake Wallet'a bağlan** seçeneğini açın. Çevrimiçi cihazda **Cüzdanlar → Cüzdanı Geri Yükle → Cupcake Uygulaması** yolunu izleyin ve eşleştirme QR kodunu doğrudan çevrimdışı telefondan tarayın. Bu işlem görüntüleme anahtarını içe aktarır. Kurtarma kelimelerini yalnızca çevrimdışı imzalayan cihazda girin. [Cupcake eşleştirme adımları](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Geri yükleme tarihini cüzdanı oluşturduğunuz tarihten birkaç gün öncesine ayarlayın. Mevcut bir cüzdanı Cupcake üzerinde geri yüklediyseniz, ilk işleminden önceki bir tarihi kullanın. Tarihin çok geç ayarlanması eski fonların atlanmasına yol açabilir. Blok yüksekliğini sıfırda bırakmak çok daha uzun sürer. Cake Wallet eşitlemenin tamamlanmasını bekleyin. [Cupcake tarama tarihi](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Cake Wallet üzerindeki eşleştirilmiş Cupcake hesabında **Al**'ı açın. Ironwood destekleyen bir gönderici için **Korumalı**'yı kullanın. Gönderenin uyumlu korumalı seçeneğe ihtiyacı varsa **Birleşik**'i kullanın ve cüzdanının bu adrese gönderebildiğini doğrulayın. **Herkese açık**, şeffaf bir adrestir. Göndermeden önce gönderim uygulamasındaki hedef adresin tamamını eşleştirilmiş hesaptaki adresle karşılaştırın. Test için harcamayı göze alabileceğiniz küçük bir yatırımla başlayın ve onaylanmasını bekleyin. [Cupcake adres türleri](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Deneme tutarı gönderin

1. Cake Wallet eşitlemeyi tamamladığında, kontrol ettiğiniz bir adrese küçük bir gönderim hazırlayın. Adresi, tutarı ve ağ ücretini kontrol edin. Cake Wallet üzerindeki gönderim onayı, Cupcake'ın taraması için hareketli bir QR kodu açar.
2. Hareketli görüntünün tamamını okumak için Cupcake tarayıcısını kullanın. Cupcake'ın onay ekranında hedef adresi ödeme yapmak istediğiniz adresle karşılaştırın. İmzalamadan önce tutarı ve ücreti inceleyin. Herhangi bir farklılık varsa işlemi iptal edin.
3. Cake Wallet'ta **QR Kodunu Tara** seçeneğiyle Cupcake'dan imzalı hareketli görüntüyü okuyun. Tarama tamamlanınca Cake Wallet işlemi ağa yayınlar. Cake Wallet üzerinde onayı kontrol edin ve fonların alıcı cüzdana ulaştığını doğrulayın. [Cupcake gönderim kılavuzu](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Herkese açık bir adrese alım yaparsanız Cake Wallet bu fonları ayrı gösterir. Korumalı olmayan fon bildirimini açın ve korumalı hâle getirme işlemini başlatın. Cupcake üzerindeki kendi hesaplarınıza aktarımı ve ücreti inceleyin, işlemi imzalayın ve yanıtı Cake Wallet içine tarayın. Korumalı bakiyeden harcama yapmadan önce onaylanmasını bekleyin. [Cupcake korumalı hâle getirme kılavuzu](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Testnet için LeekWallet derleyin

LeekWallet bağımsız denetimi olmayan, kullanıcı tarafından kurulan bir imzalayıcıdır. `v0.1.0` aygıt yazılımı, flash şifrelemesini ve güvenli önyüklemeyi devre dışı bırakır. Karta fiziksel erişim, flash belleğini açığa çıkarabilir; bu durumda PIN'in sağladığı koruma sınırlıdır. Yeni bir test seed'i kullanın ve birikimlerinizi bu derlemeden uzak tutun. Ekim ayı yardımcı uygulama derlemeleri, NU7 ağ yükseltmesinden öncedir. Zincir üstü bir testi denemeden önce güncel bir yardımcı uygulama için uyumluluk notlarını kontrol edin. Yalnızca Ekim ayı yardımcı uygulamanız varsa simülatörle başlayın. [Proje durumu](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 uyumluluk notları](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### İmzalayıcıyı birleştirin, doğrulayın ve başlatın

1. Orijinal OLED derlemesi için OV5640 kameralı ESP32-S3-N16R8 CAM kartını ve 1.5 inçlik SH1107 128 × 128 I²C OLED ekranı, EC11 döner kodlayıcısı ve İptal düğmesini kullanın. Tam kart ve pin tablosunu izleyin, modüllerini 3.3 V ile besleyin. Kablolamayı değiştirmeden önce kartın fişini çekin. [OLED bağlantı şeması](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Bu kart ve ekran için aygıt yazılımını doğrulayın. Sürüm sağlama toplamı listesindeki imzayı kontrol edin, ardından indirdiğiniz dosyayı imzalı özetiyle karşılaştırın. Boş kartı USB ile bağlayın ve projenin flaşlama talimatlarını izleyin. Sağlama görüntüsü kayıtlı cüzdanları siler. Mevcut bir kart için kurtarma yedeğinizi doğrulayın ve tam o karta ait güncelleme talimatlarını izleyin. [Sürüm doğrulama kılavuzu](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Sağlama ve görüntü güncelleme](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Flaşlama işleminden sonra kartı bilgisayardan çıkarın. QR kullanırken bağımsız bir güç kaynağından besleyin. Kartta **Yeni Cüzdan**'ı seçin, yeni bir seed oluşturun ve çevrimdışı kaydedin. Kayıtlı cüzdan seçeneğini kullanıyorsanız PIN belirleyin. Bu çalışma boyunca kartı ve yardımcı uygulamayı testnet'te tutun. [Aygıt yazılımı genel bakışı](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Testnet yardımcı uygulamasını eşleştirin ve gönderimi inceleyin

1. Projenin ZODL forkundaki 64 bitlik Android **LeekWallet Zcash (testnet)** uygulamasını kullanın. `3.17.0-leek.2` ön sürümü, `leek.1` içindeki eşleştirme sorununu giderir. Uygulamayı, eşlikçi uygulamanın imzalı sürüm bilgileriyle doğrulayın. [Android sürümler](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Uygulama doğrulama kılavuzu](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. **LeekWallet** öğesini eşlikçi uygulamada bir donanım cüzdanı olarak ekleyin. Kurulum için bir USB On-The-Go kablosu veya Bluetooth seçin, her iki ekrandaki 6 hanenin eşleştiğini kontrol edin, ardından kart üzerindeki onayı verin. Eşlikçi uygulama, taramaya başlama yüksekliğiyle birlikte salt izlemeli bir hesabı içe aktarır. [Android eşleştirme talimatları](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Bağlı cüzdanın Receive ekranında, bağlantı varken **Verify on device** seçeneğini kullanın ve kartta görüntülenen adresi telefondakiyla karşılaştırın. Ağla uyumlu bir derlemeyle test yapmak için testnet coinleri (TAZ) kullanın. Eşlikçi uygulamanın eşitlemeyi bitirmesini bekleyin. [LeekWallet alma doğrulaması](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Deneysel QR imzalama için USB veri bağlantısını kesin ve Bluetooth öğesini kapalı tutun. Eşleştirilmiş LeekWallet hesabından bir test gönderimi hazırlayın ve imzalama ekranında QR'ı seçin. Kartın kamerasının animasyonlu imzasız işlemi okuyabilmesi için telefonu sabit tutun. Kabul etmeden önce karttaki her çıktıyı inceleyin. Kartın dönüş QR'ını telefonla tarayın. Eşlikçi uygulama imzaları uygular, işlemi kanıtlar ve ağa yayınlar. Başka bir gönderim denemeden önce alıcı testnet cüzdanını kontrol edin. [LeekWallet imzalama akışı](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android QR desteği](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Elinizdeki sürümler testnet'te gönderim yapamıyorsa, projenin herkese açık test anahtarlarını kullanan simüle edilmiş kartıyla akışı inceleyin. Gerçek kurtarma kelimelerini simülatörlere, yardımcı uygulamalara ve tarayıcılara girmeyin. [LeekWallet simülatör](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Soğuk saklamaya güvenmeden önce kurtarmayı kontrol edin

Hangi imzalayıcıyı ve ağı kullandığınızı, cüzdanın oluşturulma tarihini veya blok yüksekliğini ve imzalayıcıda birden fazla hesap varsa kullanılan hesabı kaydedin. Yedek bir çevrimdışı imzalayıcıda kelimelerden ve isteğe bağlı paroladan geri yükleme alıştırması yapın. Daha fazla fon yatırmadan önce aynı hesabı oluşturduğunu doğrulayın. Yalnızca çevrimiçi cihazı kaybederseniz imzalayıcıyla yeniden eşleştirerek yardımcı uygulamayı yeniden oluşturun ve cüzdanın ilk tarihinden itibaren yeniden tarayın. Kurtarmayı denemek için çalışan tek imzalayıcınızı silmekten kaçının.

*Bu kılavuzdaki işlemler sürüm notlarına, proje belgelerine ve kaynak kod incelemesine dayanır.*

## İlgili sayfalar

- [Zcash cüzdanlar](/using-zcash/wallets)
- [Korumalı soğuk imzalama](/zcash-tech/shielded-cold-signing)
