<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS, gizlilik ve güvenliğe odaklanan, kâr amacı gütmeyen, açık kaynaklı bir mobil işletim sistemidir. Gündelik Android uygulamalarını çalıştırır, ancak saldırganların hedef aldığı bölümleri (uygulama sanal alanı, istismar önlemleri ve izin modeli) güçlendirirken telefonu kullanmayı zorlaştırmaz. Bir Zcash kullanıcısı için güçlü bir mobil öz saklama (self-custody) temelidir: Sistemi, güncel tutulan korumalı bir cüzdanla ve iyi operasyonel alışkanlıklarla birlikte kullanın.

> **Desteklenen cihazlar.** GrapheneOS yalnızca desteklenen Google Pixel telefonlara yüklenir. Motorola, MWC 2026'da GrapheneOS Foundation ile bir ortaklık duyurdu ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), ancak henüz hiçbir telefonun adı açıklanmadı. Cihaz satın almadan önce güncel liste için [resmî yükleme sayfasını](https://grapheneos.org/install/web) kontrol edin.

## Neler sunuyor?

- **Güçlendirilmiş uygulama sanal alanı.** Uygulamalar, stok Android sürümüne kıyasla birbirinden daha sıkı biçimde yalıtılır; bu da güvenliği ihlal edilmiş bir uygulamanın erişebileceklerini sınırlar.
- **İstismar önlemleri.** Bellek güvenliğini güçlendiren ve derleyici tabanlı korumalar, yaygın güvenlik açıkları sınıflarının riskini azaltır.
- **Doğrulanmış önyükleme (verified boot).** Donanım destekli anahtarlar, telefonun işletim sisteminde oynama yapılmadığını denetlemesini sağlar.
- **Ayrıntılı izinler.** Her uygulamanın nereye erişebileceğini kontrol edebilirsiniz. Buna uygulama başına Ağ ve Sensörler izinleri de dahildir; gizlilik gösterge paneli ise uygulamaların hangi izinleri kullandığını gösterir.
- **USB bağlantı noktası koruması.** Telefon kilitliyken USB bağlantı noktasına erişim kısıtlanır; böylece adli bilişim incelemeleri ve kablo üzerinden yapılan saldırılarda sık kullanılan bir yol engellenir.
- **Varsayılan olarak Şifreleme.** Cihaz depolama alanı kutudan çıktığı hâliyle şifrelenmiştir.
- **Hızlı güvenlik güncellemeleri.** Yamalar düzenli olarak yayımlanır; böylece en yeni korumalara yakın kalırsınız.
- **Güçlendirilmiş tarayıcı ve önceden yüklenmiş az sayıda uygulama.** Varsayılan tarayıcı Vanadium, güvenlik ve izleme karşıtı koruma için tasarlanmıştır. Saldırı yüzeyini küçük tutmak amacıyla sisteme çok az yazılım yüklenmiş olarak gelir.

## GrapheneOS uygulamasını yükleyin

Yalnızca resmî yükleme kılavuzlarını kullanın. Desteklenen 2 yöntem vardır:

| Yöntem | Kimler için uygun? | Kılavuz |
| --- | --- | --- |
| WebUSB yükleyicisi | Çoğu kişi; desteklenen bir tarayıcıda çalışır | [Web üzerinden yükleme kılavuzu](https://grapheneos.org/install/web) |
| Komut satırı | Tam kontrol isteyen teknik kullanıcılar | [Komut satırı yükleme kılavuzu](https://grapheneos.org/install/cli) |

Her iki yöntem için de desteklenen bir Pixel, bir USB kablosu (A veya C) ve bilgisayarda yeterli boş depolama alanı gerekir. Desteklenen işletim sistemleri ve tarayıcıların listesi her sürümde değişir; bu nedenle buradaki bir kopyaya güvenmek yerine resmî sayfadaki ön koşulları okuyun ([Web](https://grapheneos.org/install/web#prerequisites), [komut satırı](https://grapheneos.org/install/cli#prerequisites)). Komut satırı yöntemi, bu konuda rahat değilseniz önerilmez.

## İyi alışkanlıklar

**Cihaz**

- İşletim sistemini güncel tutun ve güçlü, benzersiz bir PIN veya parola belirleyin.
- Telefonu kilitsiz bırakmak yerine güvenli bir kilit ekranı kullanın.
- Telefonun kaybolması veya hasar görmesi ihtimaline karşı düzenli yedek alın.
- Yükleyicinin gerektirdiğinin ötesinde telefonu rootlamayın veya önyükleyici kilidini açmayın; bunlar yukarıdaki korumaları zayıflatır.

**Uygulamalar ve hesaplar**

- Her uygulamaya yalnızca ihtiyaç duyduğu izinleri verin ve izinleri zaman zaman gözden geçirin.
- Uygulamaları doğrulayabileceğiniz kaynaklardan yükleyin; artık kullanmadıklarınızı veya güvenmediklerinizi kaldırın.
- Çevrimiçi hesaplarınızda iki faktörlü kimlik doğrulamayı etkinleştirin; en güçlü seçenek [donanım güvenlik anahtarı](/privacy-tools/2fa-hardware-devices) kullanmaktır.
- Varsayılan ayarları gözden geçirin ve gizlilik tercihlerinize uyacak şekilde düzenleyin.

**Ağ ve konum**

- Halka açık Wi-Fi kullanırken dikkatli olun ve gerektiğinde VPN kullanın.
- Konum erişimini uygulama bazında sınırlandırın.
- İstenmeyen bağlantıları ve ekleri olası oltalama girişimleri olarak değerlendirin.

**Topluluk**

- Güncellemeler ve güvenlik önerileri için en iyi kaynak GrapheneOS ekibi ve forumudur: [ekiple iletişime geçin](https://grapheneos.org/contact).

## İlgili sayfalar

- [Güvenli Mesajlaşma](/privacy-tools/secure-messengers): Güçlendirilmiş bir cihazda özel iletişim
- [PGP ile Şifreleme](/privacy-tools/pgp-encryption): Şifrelenmiş e-posta ve dosya alışverişi
- [VPN ve DVPN](/privacy-tools/vpn-and-dvpn): Mobil cihazlarda ağ katmanı gizliliği
- [Web Tarayıcıları](/privacy-tools/web-browsers): Mobil tarayıcı seçme ve güvenli hâle getirme
