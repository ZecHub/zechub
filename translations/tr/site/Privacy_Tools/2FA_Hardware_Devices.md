[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# 2FA Donanım Aygıtları

Veri güvenliği ve gizlilik (privacy), hem bireyler hem de işletmeler için kritik öneme sahiptir. Siber saldırılar ve veri ihlalleri giderek yaygınlaşıyor; hassas verileri korumak ve gizliliğinizi sürdürmek için proaktif adımlar atmanız çok önemlidir. Bu önlemlerden biri de aygıtlarınızı ve verilerinizi korumak için ek bir güvenlik katmanı sağlayan donanım güvenlik anahtarları (hardware security keys) kullanmaktır.

## Donanım anahtarı nedir?

Donanım güvenlik anahtarı, hesaplarınızı ve aygıtlarınızı korumak için iki faktörlü kimlik doğrulamada (two-factor authentication, 2FA) kullanılan fiziksel bir aygıttır. Hesaplarınıza ve verilerinize yalnızca yetkili kullanıcıların erişebilmesini sağlamak için kullanıcı adınız ve parolanızla birlikte çalışır.

USB bellek, NFC kartı veya Bluetooth aygıtları gibi çeşitli biçimlerde bulunurlar.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Nasıl çalışır?

Örneğin Binance ve Coinbase borsaları gibi, bu teknolojiyi destekleyen web sitelerinde veya platformlarda donanım güvenlik anahtarları aracılığıyla 2FA’yı etkinleştirmeniz gerekir.

YubiKey gibi donanım güvenlik anahtarlarında, anahtarı masaüstü bilgisayarınızın/dizüstü bilgisayarınızın veya akıllı telefonunuzun USB ya da Type-C bağlantı noktasına takmanız yeterlidir; doğrulamayı sizin yerinize anahtar tamamlar.

## Neden kullanmalı?

FIDO U2F veya FIDO2/WebAuthn ile kullanıldığında donanım güvenlik anahtarı, yazıp girmeniz için bir kod oluşturmak yerine yeni bir doğrulama isteğini imzalayarak kimliğinizi doğrular. Hizmet açık anahtarı saklarken özel anahtar kimlik doğrulayıcıda kalır. Kimlik bilgileri hizmete özgüdür ve tarayıcı, kimlik avına (phishing) karşı koruma sağlamak için güvenen tarafın (relying party) kimliğini denetler. Bu avantajlar, çok protokollü bir anahtarın destekleyebileceği her yöntemi değil, FIDO kimlik doğrulamasını açıklar. Kullanmayı düşündüğünüz yöntemin hizmetiniz, tarayıcınız, aygıtınız ve bağlantı türünüz tarafından desteklendiğini kontrol edin. [Yubico’ın WebAuthn tanıtımına](https://developers.yubico.com/WebAuthn/) ve [FIDO2/WebAuthn geliştirici kılavuzuna](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/) bakın.

## Satın almadan önce

### Uyumluluk

Hayır, donanım güvenlik anahtarları birçok farklı biçimde bulunur ve tüm aygıtlarla ve işletim sistemleriyle uyumlu olmayabilir. Bir anahtar satın almadan önce aygıtınızla ve işletim sisteminizle uyumlu olduğundan emin olun.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Tek anahtar, birçok hesap

Evet, tek bir donanım güvenlik anahtarı farklı web sitelerindeki ve hizmetlerdeki birden çok hesabı korumak için kullanılabilir.

### Anahtarınızı kaybederseniz

Donanım güvenlik anahtarınızı kaybederseniz hesaplarınıza erişiminizi kaybetme riskiyle karşı karşıya kalırsınız. Bu durumu önlemek için yedek bir anahtarınızın veya alternatif bir kimlik doğrulama yönteminizin olması önerilir.

## Karşılaştırılan üç anahtar

Piyasada bulunan 2FA donanımına ilişkin bazı örnekler aşağıda verilmiştir.

| Anahtar | Bağlantı | Standartlar | Bilinmesi gerekenler |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (adaptörle USB-C) veya NFC | FIDO U2F ve birçok hizmet | Kompakt, dayanıklı ve su geçirmez |
| Thetis Fido U2F | USB, katlanabilir tasarım | Yalnızca FIDO U2F | Fiyat-performans açısından en iyisi; Bluetooth, UAF veya OTP yok |
| CryptoTrust OnlyKey | Dahili tuş takımına sahip USB | FIDO2 U2F, Yubico OTP, TOTP | 24 OTP hesabı, parola ve kullanıcı adı saklar; arayüzü kullanışsızdır |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Birçok güvenlik anahtarının kullandığı FIDO U2F açık kimlik doğrulama standardının ortak geliştiricisi olan Yubico tarafından üretilen YubiKey 5 NFC ile aygıtlarınızı güvenle koruyabilirsiniz. Adından da anlaşılacağı gibi USB A (veya adaptör kullanarak USB C) ya da NFC üzerinden çalışır.

Google Chrome, Facebook, Dropbox, LastPass, 1Password ve daha fazlası da dahil olmak üzere birçok hizmetle kutudan çıktığı gibi uyumludur. YubiKey 5 kompakt, dayanıklı ve hafiftir; hatta su geçirmezdir.

Hizmetin talimatlarını izleyip istendiğinde anahtarı USB yuvasına takarak YubiKey’ı ikinci bir U2F faktörü olarak sorunsuzca yapılandırabilirsiniz. Anahtar üzerindeki altın renkli daireye dokunmanız veya basmanız anahtarınızı kaydeder. Böylece bir sonraki oturum açışınızda parolanızı girmeniz, anahtarı takmanız ve ona dokunmanız yeterli olur.

### Thetis Fido U2F Güvenlik Anahtarı

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Güvenlik anahtarında fiyat-performans açısından en iyi seçeneği arıyorsanız Thetis’in bu modeli listenizde yer almalı. Dahili Bluetooth yoktur (daha pahalı bir modelde bulunur) ve yalnızca FIDO U2F standardını desteklediğinden UAF veya OTP uyumluluğu sunmaz. Ancak Windows, macOS veya Linux üzerinde tarayıcı olarak Chrome ya da Opera kullanıyorsanız web sitelerine güvenli erişim sağlar.

Bu uygun fiyatlı güvenlik anahtarı, taşınırken bağlantı noktasının zarar görmesini önleyen döner alüminyum kasalı kompakt ve katlanabilir bir tasarıma sahiptir. Siyah, Altın ve Gümüş olmak üzere 3 çekici renkte sunulur.

Plastik kasa sağlam ve oldukça dayanıklı hissettirir, ancak çantanızda ağır eşyaların yanına koymamaya dikkat etmelisiniz. Anahtardaki delik yeterince büyük olmadığından anahtarlık veya kordon takma seçenekleriniz sınırlı olacaktır.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Adından da anlaşılacağı gibi OnlyKey, rakiplerinde bulunmayan bazı kullanışlı özelliklere sahiptir. Bilgisayarlara sızabilen tuş kaydedicileri devre dışı bırakabilen dahili bir tuş takımı sayesinde, bilgisayarın veya web sitesinin güvenliğinin ihlal edilmesi durumunda çevrimiçi hesapları güvende tutabilir. FIDO 2 U2F, Yubico OTP ve TOTP dahil olmak üzere birden çok 2FA yöntemini destekler.

Genel kullanım için en iyi parola yöneticisi olmasa da OnlyKey, tek bir anahtarda 24 OTP hesabı, 24 parola ve 24 kullanıcı adı/URL saklayabilir. Birden çok parolayı aklınızda tutmak istemiyorsanız ve bunu anahtarın sizin yerinize yapmasını istiyorsanız bu özellik oldukça kullanışlıdır.

Şifrelenmiş yedekleme, kendi kendini imha etme (belirli sayıda hatalı denemeden sonra aygıtın içeriğini siler) ve yeni özelliklere erişmek için bellenimi güncelleme olanağı gibi özellikler sunar. Öte yandan kullanıcı arayüzü hiç de ideal değildir.

## Google hesabınıza anahtar ekleme

Artık 2FA donanım anahtarlarının ne olduğunu ve nasıl çalıştığını bildiğinize göre, anahtarınızı Google hesabınıza şu şekilde bağlayabilirsiniz.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
