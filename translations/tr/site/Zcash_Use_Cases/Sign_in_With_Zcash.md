# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="lock icon"/> Zcash ile Oturum Açın

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Orta Seviye - 7 dk</span>

Parola kullanmak yerine, bir Zcash adresini kontrol ettiğinizi kanıtlayarak giriş yapın. Korumalı adresler bakiyeleri ve işlem geçmişini gizlediğinden, kontrolü kanıtlamak mali durumunuzu açığa çıkarmaz. Günümüzde iki tasarım kullanılıyor: bir doğrulama isteğini imzalamak veya memo alanında bir kod bulunan korumalı ödeme göndermek. Bu yaklaşım henüz erken aşamada; onaylanmış bir standart yok ve uygulamalar birbiriyle uyumlu çalışmıyor.

Bu kılavuz, kişisel veri toplamadan parola gerektirmeyen oturum açma olanağı sunmak isteyen geliştiriciler ve her siteye e-posta adresini vermek istemeyen kullanıcılar içindir.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Sorun

Çoğu oturum açma seçeneği bazı bilgileri açığa çıkarır:

- **Parolalar ve e-posta**, kimliğinize bağlı bir hesap oluşturur ve her ikisi de veri ihlallerinde sızdırılan verilerin arasında yer alır
- **Sosyal hesapla oturum açma**, kimlik sağlayıcısına nerelerde ve ne zaman oturum açtığınızı bildirir
- **Şeffaf Zincirlerde (transparent chains) cüzdanla oturum açmak** göründüğünden daha kötüdür. Bir cüzdan bağlamak, tüm bakiyenizi ve işlem geçmişinizi siteye kalıcı olarak açığa çıkarabilir

Genellikle kolaylık ile bilgi paylaşımı arasında seçim yapmak zorunda kalırsınız.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="spark icon"/> Neden Zcash?

Zcash, *kontrolü kanıtlamayı* ve *mali durumu açığa çıkarmayı* birbirinden ayırır:

- **Korumalı adresler**, bakiyeleri ve işlem geçmişini gizli tutar; dolayısıyla böyle bir adrese sahip olduğunuzu kanıtlamanız, neye sahip olduğunuz hakkında hiçbir bilgi vermez
- **Şifrelenmiş memolar**, tek kullanımlık bir oturum açma kodunu bir işlemin içinde gizlice taşıyabilir
- **Görüntüleme anahtarları (viewing keys)** seçici açıklama (selective disclosure) olanağı sunar; böylece bir uygulamaya yalnızca ihtiyaç duyduğu bilgilere okuma erişimi verebilirsiniz

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Nasıl Çalışır?

İki yaklaşım ortaya çıktı. Her ikisinde de uygulama, parolanız olmadan sizi tanımlamak için kullanılabilecek kalıcı bir tanımlayıcıya sahip olur.

### Yaklaşım 1: Bir doğrulama sorgusunu imzalayın

1. Uygulama rastgele, tek kullanımlık bir doğrulama sorgusu oluşturur
2. Cüzdanınız, adresinizin arkasındaki anahtarla bu sorguyu imzalar
3. Uygulama imzayı doğrular ve oturumunuzu açar

Hiçbir şey ağa yayınlanmadığı için ücret ödemezsiniz ve bir bloğu beklemeniz gerekmez. İlgili belirtim [ZIP 304, Sapling Adres İmzaları](https://zips.z.cash/zip-0304) belgesidir. Bu belge hâlâ taslak olduğundan, cüzdanların mesaj imzalama desteği farklılık gösterir.

### Yaklaşım 2: Korumalı bir ödemeyle kanıtlayın

1. Uygulama tek kullanımlık bir kod oluşturur ve ödeme isteğini gösterir
2. Bu kodu memo alanına ekleyerek küçük bir korumalı işlem gönderirsiniz
3. Uygulama memoyu izler, kodu eşleştirir ve oturumunuzu açar

Bu yöntem, günümüzde memoları destekleyen cüzdanlarla çalışır; bunların çoğu da memoları destekler. Karşılığında ağ ücreti ödersiniz ve işlemin onaylanmasını beklersiniz.

### Adresi gizli tutma

Uygulamanın sizi tanımak için adresinizi saklaması gerekmez. Bazı uygulamalar adresi uygulamaya özel bir değerle birlikte özetler; böylece her site aynı kullanıcı için farklı, kalıcı bir tanımlayıcı görür. Bu sayede siteler hesaplarınızı birbirine bağlamak için bilgileri karşılaştıramaz.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Dikkate Alınması Gerekenler

Bu yöntemi uygulamadan veya ona güvenmeden önce bilmeniz faydalı olacaktır.

| | İmzalı doğrulama sorgusu | Korumalı ödeme |
|---|---|---|
| Maliyet | Ücretsiz | Her oturum açma için ağ ücreti |
| Hız | Anında | Onay beklenir |
| Cüzdan desteği | Sınırlı; ZIP 304 taslak aşamasında | Yaygın; yalnızca memo desteği gerekir |
| Zincirde kayıt bırakır mı? | Hayır | Evet, bir işlem oluşur |

Ortak sınırlamalar:

- **Varsayılan olarak hesap kurtarma olanağı yoktur.** Uygulama bir kurtarma yolu tasarlamadıysa anahtarınızı kaybetmeniz hesabınızı da kaybetmeniz anlamına gelir
- **Adresi tekrar kullanmak sizi birbirine bağlayabilir.** Aynı adresi birçok sitede kullanmak izlenme sorununu yeniden ortaya çıkarır; bu nedenle uygulamaya özel tanımlayıcılar önemlidir
- **Onaylanmış bir standart yoktur.** Her projenin kendi yöntemi vardır; dolayısıyla bir proje için oluşturulan oturum açma yöntemi başka bir projede çalışmaz
- **Tek başına anonimlik sağlamaz.** Mali durumunuzu uygulamadan gizler; ancak oturum açtıktan sonra uygulama yaptıklarınızın profilini yine de çıkarabilir

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kaçınılması Gereken Yaygın Hatalar

- Bir doğrulama kodunu tekrar kullanmak. Her kod tek kullanımlık olmalı ve kısa sürede geçerliliğini yitirmelidir; aksi hâlde ele geçirilen bir kod yeniden kullanılabilir
- Kullanıcılardan oturum açmak için kayda değer bir miktar göndermelerini istemek. Ödeme bir kanıttır; bu nedenle tutar çok küçük olmalıdır
- Uygulamaya özel bir tanımlayıcının aynı işi göreceği durumlarda ham adresi saklamak
- Mesaj imzalamanın her yerde çalıştığını varsaymak. Kullanıcılarınızın gerçekten kullandığı cüzdanları kontrol edin
- Bir memonun gönderildikten sonra gizli kalacağını varsaymak. Memo, göndericinin işlem yaptığını kanıtlar; parola değildir

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="done icon"/> Bu Alanı Araştıran Projeler

Bu projeler, [ZecHub Hackathon 3.0](https://zechub.wiki/hackathon) etkinliğinin **Zcash Oturum Açma** kategorisi için geliştirildi. Tamamlanmış ürünlerden ziyade deneysel çalışmalardır ve aynı fikrin ne kadar farklı biçimlerde uygulanabileceğini gösterirler.

- **ZecAuth** - Zcash için, WalletConnect’in başka yerlerde yaptıklarına benzer bir cüzdan bağlantı protokolü. Uygulama, oturum açma, ödeme istekleri veya görüntüleme erişimi gibi istenen izinlerin yanı sıra bir doğrulama sorgusu içeren QR kodu ya da `zecauth://` bağlantısı gösterir. İşlem, ücret veya Zincir etkileşimi yoktur. Kodla birlikte yazılı bir protokol belirtimi de sunar
- **ZShield** - korumalı bir adresi W3C DID ve OpenID Connect kimliğine dönüştürür. Tarayıcı bir anahtar çifti oluşturur, sunucu ZIP 304 tarzı bir arayüz üzerinden bir nonce gönderir, cüzdan bunu imzalar ve sunucu bir JWT döndürür. Sonuç OIDC ile uyumlu olduğundan, mevcut uygulamalar özel entegrasyon gerektirmeden bu kimliği kullanabilir
- **ZecPass** - sahipliği imzalı bir memo aracılığıyla kanıtlar ve uygulamanın kullanıcının adresini hiçbir zaman öğrenmemesi için tasarlanmıştır. Kalıcı bir tanımlayıcı olarak uygulama kapsamında kullanılan bir özet türetir, doğrulama sorgularını tek kullanımlık ve süre sınırlı tutar, ayrıca kullanıma hazır bir React düğmesiyle Node doğrulama kitaplığı sunar
- **Portal** - ana ağda çalışan bu yöntemle, memo alanında tek kullanımlık bir kod bulunan korumalı işlem göndererek oturum açılır. Aynı akış, ücretli içeriğin kilidini açmak ve bir bağlantı üzerinden para gönderip almak için de kullanılır
- **ZcashMe** - kimlik kanıtı olarak korumalı ödeme kullanır ve oturum açmanın dizüstü bilgisayarda tarayıcı eklentisi gerektirmemesi için masaüstü ile mobil cihaz arasındaki boşluğa odaklanır
- **ZBooks** - Zcash ile oturum açmayı ürünün kendisi olarak değil, yeniden kullanılabilir bir kimlik doğrulama yapıtaşı olarak ele alan muhasebe ve ödeme aracı. Hazine verilerini Birleşik Full Viewing Key aracılığıyla okur

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> İlgili sayfalar

- [Memolar](/using-zcash/memos) - şifrelenmiş memoların nasıl çalıştığı ve oturum açma kodunun memo içinde nasıl taşındığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - harcama yetkisi vermeden salt okunur erişim sağlama
- [Korumalı ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) ile Kayıt Tutma - aynı seçici açıklama fikrinin muhasebeye uygulanması
- [Kimliği Bağlamadan Para Gönderme](/zcash-use-cases/send-money-without-linking-identity) - adresi tekrar kullanmanın gizliliği neden zedelediği

<br/>
