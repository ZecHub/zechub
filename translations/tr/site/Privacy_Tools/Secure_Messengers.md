[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Güvenli Mesajlaşma Uygulamaları

Güvenli bir mesajlaşma uygulaması, konuşma içeriğini yalnızca konuşmaya katılan kişilerin okuyabilmesini sağlar. Bu sayfa, uçtan uca Şifrelemenin (E2EE) size neler sağladığını, nerede yetersiz kaldığını ve Zcash ile şifrelenmiş mesaj göndermek de dahil olmak üzere, gizli mesajlaşmanın dört yolunu açıklıyor.

## Uçtan uca Şifreleme ne işe yarar?

E2EE ile mesajlar gönderenin cihazında şifrelenir ve yalnızca alıcının cihazında şifresi çözülür. Uygulama sağlayıcısı ve ağı izleyen kişiler mesajı iletebilir, ancak okuyamaz.

- **Gizlilik.** İçeriği yalnızca hedeflenen alıcı okuyabilir; hizmeti işleten şirket bile okuyamaz.
- **Güvenlik.** Ele geçirilen veriler, birisi anahtarları elinde tutmadığı sürece, aktarım sırasında ve sağlayıcının sunucularında okunamaz durumda kalır.
- **Kontrol.** Mesajlarınızı, dosyalarınızı ve anahtarlarınızı kimin elinde tutacağına siz karar verirsiniz.

> **Sınırları bilin.** E2EE içeriği korur, ancak çevresindeki her şeyi korumaz. Uygulamaya bağlı olarak sağlayıcı, kimin kiminle, ne zaman ve nereden konuştuğunu yine de görebilir. Ayrıca zaten ele geçirilmiş bir telefonu veya korumasız bir yedeklemede saklanan mesajları korumaz. Bir uygulamayı yalnızca “şifreli” sözcüğüne bakarak değil, neleri gizlediğine göre seçin.

## Seçeneklerin karşılaştırması

| Seçenek | Hesap gerekli mi? | Hangi amaçlar için uygun? | Bilinmesi gerekenler |
| --- | --- | --- | --- |
| Zcash ile şifrelenmiş memolar | Bir Zcash cüzdanı | Korumalı ödeme ile gönderilen kısa, gizli notlar | İşlem başına 512 bayt, düşük ücret, teslimat en az bir blok sürer |
| Signal | Kayıt için telefon numarası | Günlük gizli sohbet ve aramalar | Ücretsiz; kullanıcı adları, kişilerinize numaranızı vermekten kaçınmanızı sağlar |
| Bison Relay | Gerekmez | Hesapsız, asgari meta verili mesajlaşma | Gönderilen ve alınan her mesaj için Decred Lightning Network üzerinden ödeme yapılır |
| Session | Gerekmez (telefon veya e-posta yok) | Asgari meta verili ve soğan yönlendirmeli sohbet | 2026'da finansman sorunu; aşağıdaki nota bakın |

## Zcash ile şifrelenmiş memolar

Zcash masaüstü ve mobil cüzdanlar, korumalı bir işlemle birlikte şifrelenmiş bir mesaj gönderebilir. Memo en fazla 512 bayt olabilir ve ücret 1 ABD sentinden azdır. Korumalı işlemlerin nasıl algılandığı ve blokların ne sıklıkta üretildiği nedeniyle mesajın ulaşması bir dakika veya daha uzun sürebilir.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

[z.cash/wallets](https://z.cash/wallets) adresinden bir cüzdan edinin.

## Signal

Signal, uçtan uca Şifreleme kullanan ücretsiz ve kullanımı kolay bir mesajlaşma uygulamasıdır. Önceden deneyim gerektirmez ve gizli sohbet ve arama isteyen çoğu kişi için iyi bir varsayılan seçenektir.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Signal'ı indirin](https://signal.org/download/)

## Bison Relay

Bison Relay 2022'de kullanıma sunuldu ve hesap gerektirmez. Gönderilen ve alınan her mesaj için Decred Lightning Network üzerinden ayrı ayrı ödeme yapılır. Amaç, hesapları ortadan kaldırıp meta verileri en aza indirmek ve sansür uygulamayı zorlaştırmaktır.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Bison Relay'i indirin](https://bisonrelay.org/download)

## Session

Session, hassas meta verileri en aza indirmek için geliştirilmiş, uçtan uca şifrelenmiş bir mesajlaşma uygulamasıdır. Telefon numarası veya e-posta adresi vermeden hesap oluşturursunuz ve mesajlar soğan yönlendirmeli bir ağ üzerinden iletilir; böylece hiçbir merkezi sunucu IP adresinizi mesajlarınızla birlikte göremez.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Durum.** Session Technology Foundation, Nisan 2026'da ücretli çalışanlarının çalışmayı bıraktığını ve bağışların kritik hizmetleri yalnızca 8 Temmuz 2026'ya kadar karşılayacağını açıkladı; uygulamanın bakımını gönüllüler üstlendi ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Ekim 2026'da ileriye dönük gizlilik ve kuantum sonrası Şifreleme ekleyen Protocol v2 spesifikasyonunu yayımladı, ancak v2 henüz bütünüyle kullanıma sunulmamıştı ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Uygulamaya güvenmeden önce projenin güncel durumunu kontrol edin.

[Session'ı edinin](https://getsession.org)
