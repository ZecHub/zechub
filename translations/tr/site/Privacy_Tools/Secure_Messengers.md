[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Güvenli Mesajlaşma

Güvenli bir mesajlaşma uygulaması, konuşmanın içeriğini yalnızca konuşmaya katılan kişilerin okuyabilmesini sağlar. Bu sayfada uçtan uca şifrelemenin (end-to-end encryption, E2EE) size neler sağladığı, hangi noktalarda yetersiz kaldığı ve Zcash ile şifreli mesaj göndermek de dahil olmak üzere özel mesajlaşma için kullanabileceğiniz 4 yöntem açıklanıyor.

## Uçtan uca şifreleme ne sağlar

E2EE kullanıldığında mesajlar gönderenin cihazında şifrelenir ve yalnızca alıcının cihazında şifresi çözülür. Uygulamanın sağlayıcısı ve ağı izleyen kişiler mesajı iletebilir, ancak okuyamaz.

- **Gizlilik.** İçeriği yalnızca amaçlanan alıcı okuyabilir; hizmeti işleten şirket bile okuyamaz.
- **Güvenlik.** Birinin anahtarları elinde bulundurduğu durumlar dışında, ele geçirilen veriler aktarım sırasında ve sağlayıcının sunucularında okunamaz durumda kalır.
- **Kontrol.** Mesajlarınızı, dosyalarınızı ve anahtarlarınızı kimin elinde bulunduracağına siz karar verirsiniz.

> **Sınırları bilin.** E2EE içeriği korur, ancak içeriğin çevresindeki her şeyi korumaz. Uygulamaya bağlı olarak sağlayıcı hâlâ kimin kiminle, ne zaman ve nereden konuştuğunu görebilir. Ayrıca zaten ele geçirilmiş bir telefonu veya korumasız bir yedeklemede saklanan mesajları da korumaz. Bir uygulamayı yalnızca “”şifreli”” sözcüğüne bakarak değil, neleri gizlediğine göre seçin.

## Seçeneklerin karşılaştırması

| Seçenek | Hesap gerekli mi | Ne için uygundur | Bilinmesi gerekenler |
| --- | --- | --- | --- |
| Zcash şifreli memolar | Bir Zcash cüzdanı | Korumalı bir ödemeyle gönderilen kısa, özel notlar | İşlem başına 512 bayt, düşük ücret; teslimat en az bir blok sürer |
| Signal | Kayıt için telefon numarası | Günlük özel sohbet ve aramalar | Ücretsiz; kullanıcı adları, kişilerinize numaranızı vermeden iletişim kurmanızı sağlar |
| Bison Relay | Gerekmez | Hesapsız ve en az üstveriyle mesajlaşma | Gönderilen her mesaj için Decred Lightning Network üzerinden ayrı ayrı ödeme yapılır |
| Session | Gerekmez (telefon veya e-posta yok) | En az üstveriyle ve soğan yönlendirmesiyle sohbet | 2026'da finansman sorunu yaşandı; aşağıdaki açıklamaya bakın |

## Zcash şifreli memolar

Zcash masaüstü ve mobil cüzdanlar, korumalı bir işlemle birlikte şifreli bir mesaj gönderebilir. Memo en fazla 512 bayt olabilir ve ücret 1 ABD sentinden düşüktür. Korumalı işlemlerin nasıl tespit edildiği ve blokların ne sıklıkta üretildiği nedeniyle mesajın ulaşması 1 dakika veya daha uzun sürebilir.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

[z.cash/wallets](https://z.cash/wallets) adresinden cüzdan edinin.

## Signal

Signal, uçtan uca şifreleme kullanan ücretsiz ve kullanımı kolay bir mesajlaşma uygulamasıdır. Önceden deneyim gerektirmez ve özel sohbet ile arama yapmak isteyen çoğu kişi için iyi bir varsayılan seçenektir.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Signal'ı indirin](https://signal.org/download/)

## Bison Relay

Bison Relay 2022'de kullanıma sunuldu ve hesap gerektirmez. Gönderilen ve alınan her mesaj için Decred Lightning Network üzerinden ayrı ayrı ödeme yapılır. Amaç, hesapları ortadan kaldırıp üstveriyi en aza indirmek ve sansür uygulamayı zorlaştırmaktır.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Bison Relay'i indirin](https://bisonrelay.org/download)

## Session

Session, hassas üstveriyi en aza indirmek için tasarlanmış, uçtan uca şifreleme kullanan bir mesajlaşma uygulamasıdır. Telefon numarası veya e-posta adresi olmadan hesap oluşturursunuz ve mesajlar soğan yönlendirmeli bir ağ üzerinden iletilir. Böylece hiçbir merkezi sunucu IP adresinizi mesajlarınızla birlikte göremez.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Durum.** Session Technology Foundation, Nisan 2026'da ücretli çalışanlarının çalışmayı bıraktığını ve bağışların kritik hizmetleri yalnızca 8 Temmuz 2026'ya kadar karşılayabildiğini, uygulamanın bakımını ise gönüllülerin üstlendiğini bildirdi ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Ekim 2026'da ileri gizlilik (forward secrecy) ve kuantum sonrası şifreleme (post-quantum encryption) özellikleri ekleyen Protocol v2 belirtimini yayımladı, ancak v2 henüz bütünüyle kullanıma sunulmamıştı ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Uygulamaya güvenmeden önce projenin güncel durumunu kontrol edin.

[Session'ı edinin](https://getsession.org)
