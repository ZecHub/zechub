[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Güvenli Mesajlaşma Uygulamaları

## Kısaca

* Uçtan uca Şifreleme (E2EE), bir mesajı yalnızca gönderenin ve alıcının okuyabilmesi demektir. Uygulama sağlayıcısı mesajı okuyamaz.
* E2EE gizliliği korur, verileri aktarım sırasında ve depolandıkları yerde güvende tutar ve kullanıcılara kendi bilgileri üzerinde denetim sağlar.
* Bu sayfada Zcash şifrelenmiş memolar, Signal, BisonRelay ve Session ele alınmaktadır. Her biri farklı miktarda meta veriyi gizler.
* Signal ve iMessage, “”şimdi topla, sonra şifreyi çöz”” saldırılarına karşı korunmak için kuantum sonrası anahtar değişimi ekledi.
* Bir Zcash memo, korumalı bir ödemenin içinde iletilir: korumalı çıktı başına en fazla 512 bayt; işlem onaylandıktan ve alıcının cüzdanı eşitlendikten sonra teslim edilir.

## Temel Açıklama

### Uçtan uca Şifreleme

Güvenli mesajlaşma uygulamalarında uçtan uca Şifreleme, bir konuşmayı koruma altında tutan bir güvenlik yöntemidir. Mesajlar bir cihazdan diğerine giderken, mesajı gönderdiğiniz iletişim uygulaması da dahil olmak üzere hiç kimse ve hiçbir üçüncü taraf uygun mesajları okuyamaz. Ayrıca Facebook, WhatsApp ve Zoom gibi pek çok yenilikçi ve önde gelen mesajlaşma hizmeti sağlayıcısı uçtan uca Şifreleme teknolojisinden zaten yararlanıyor.

### E2EE neden gereklidir?

Uçtan uca Şifreleme teknolojisi, finans, iletişim ve sağlık sektörleri dahil ancak bunlarla sınırlı olmamak üzere veri güvenliğinin gerekli olduğu durumlarda büyük önem taşır. Kurumların veri gizliliği ve güvenliğiyle ilgili düzenlemelere ve yasalara sorunsuzca uymasını sağlar.

**Veri Gizliliği**: Uçtan uca Şifreleme ile bir mesaja veya veriye yalnızca amaçlanan alıcının erişebileceği ve şifresini çözebileceği söylenir. Yani Facebook ve WhatsApp gibi mesajlaşma hizmeti sağlayıcıları bile içeriği okuyamaz. Bu yüksek düzeyde veri gizliliği, finansal işlemler, iş iletişimleri veya yetkisiz erişime karşı korunması gereken özel sohbetler gibi hassas bilgilerin açığa çıkmasını istemeyen kullanıcılar ve kurumlar için önemlidir.

**Veri Güvenliği**: Bu güçlü teknoloji düzeyi, verilerin aktarımdayken veya depolandıkları yerde olası ihlallere karşı korunmasını sağlar.
Veriler sunucular veya internet üzerinden aktarılırken, bilgisayar korsanları gibi yetkisiz kullanıcılar tarafından ele geçirilmeye açık hâle gelir. Uçtan uca Şifreleme teknolojisiyle iletilen veriler ele geçirilebilir, ancak gönderenin ya da alıcının Şifreleme anahtarına sahip olmadığı sürece okunamaz durumda kalır. Bu, bireysel ve kurumsal iletişimlerin güvende kalmasını sağlarken veri ihlallerinin düzeyini de azaltabilir.

**Güven ve Kullanıcı Denetimi**: Uçtan uca Şifreleme, bireylerin ve kurumların mesajlarının, dosyalarının ve diğer hassas bilgilerinin yetkisiz erişime karşı korunduğunu bilerek özgürce iletişim kurmasını sağlar. Aynı zamanda bu teknoloji, bireyleri ve kurumları devletlerin erişim girişimlerine ve gözetimine karşı korumaya yardımcı olur.

### Kuantum sonrası koruma

Yeterince güçlü bir kuantum bilgisayar, günümüzde çoğu mesajlaşma uygulamasının kullandığı anahtar değişimini kırabilir. Saldırganlar şifrelenmiş mesajları şimdi kaydedip o günü bekleyebilir. Bu risk “”şimdi topla, sonra şifreyi çöz”” olarak adlandırılır.

Mesajlaşma ekipleri klasik yöntemlere ek olarak kuantum sonrası kriptografi eklemeye başladı. Signal, 2023 tarihinde [PQXDH](https://signal.org/blog/pqxdh/) el sıkışma protokolünü ekledi. Ekim 2025 tarihinde mevcut Double Ratchet'ın yanında çalışan [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/) özelliğini ekledi. Birlikte Triple Ratchet'ı oluştururlar; böylece iki katmandan biri kırılsa bile mesaj korunmaya devam eder. Apple, iOS 17.4 sürümünde iMessage'a [PQ3](https://security.apple.com/blog/imessage-pq3/) ekledi.

Zcash memolar da aynı sorunla karşı karşıyadır. Korumalı note şifreli metinleri Zincir üzerinde herkese açıktır. Alıcı adresini bilen biri bunları şimdi kaydedip daha sonra şifrelerini çözmeyi deneyebilir. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) sayfası, bugün nelerin korunduğunu ve hangi çalışmaların sürdüğünü açıklar.

### Bazı Popüler Güvenli Mesajlaşma Uygulamaları

**Zcash Şifrelenmiş Memolar**

Korumalı memoları destekleyen Zcash cüzdanlar, kullanıcıların korumalı ödemelere şifrelenmiş mesajlar eklemesine olanak tanır. Her korumalı çıktının kendine ait 512 baytlık bir memo alanı vardır; bu, işlemin tamamı için geçerli tek bir 512 baytlık sınır değildir. Metin biçimi ve cüzdan desteği için [Memos](/using-zcash/memos) sayfasına bakın. İşlem ücretleri ZEC cinsinden ödenir ve [ZIP 317](https://zips.z.cash/zip-0317), işlem karmaşıklığına bağlı geleneksel bir ücreti tanımlar. ABD doları cinsinden maliyet de ZEC borsa kuruna göre değişir; bu nedenle ücretin 1 ABD sentinden düşük olacağı garanti edilmez. Göndermeden önce cüzdanın ücret teklifini kontrol edin. Mesajın teslimi, işlemin yayılmasına, onay politikasına ve alıcının cüzdanının eşitlenmesine bağlıdır; anlık sohbet değildir.

Deneyin: https://z.cash/wallets

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Signal uygulaması**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal özel mesajlaşma uygulaması, en üst düzeyde veri gizliliği sunan güvenli bir mesajlaşma uygulamasıdır. Signal özel mesajlaşma uygulaması ücretsiz ve kullanımı kolaydır; kullanıcıların önceden deneyim sahibi olması gerekmez. Signal uygulamasındaki uçtan uca Şifreleme teknolojisi, iletişiminizin tamamen özel kalmasını sağlar. Özel mesajları güvenli biçimde göndermek isteyen herkes Signal özel mesajlaşma uygulamasını kullanmayı değerlendirmelidir; çünkü uygulama hem siber güvenlik açıklarınızı hem de dijital ayak izinizi büyük ölçüde azaltır.

Deneyin: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

Bison Relay uygulaması 2022 yılında kullanıma sunuldu. Bison Relay, kullanıcıların hesap sahibi olmasına bağlı değildir; inanılmaz ama gerçek! Burada gönderilen ve alınan her mesaj için Decred Lightning Network üzerinden ayrı ayrı ödeme yapılır. Bu uygulamanın tek amacı, meta veriyi en aza indirirken hesap ihtiyacını tamamen ortadan kaldırmaktır. Öte yandan Bison Relay, sansürün genellikle uygulanma biçimine son verdi.

Deneyin: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Session Uygulaması**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Session uygulamasının ne olduğunu bilmiyorsanız endişelenmeyin! Kısaca anlatalım: Session, uçtan uca şifrelenmiş mesajlaşma uygulamalarından biridir. Uygulama, hassas meta verileri en aza indirmek için geliştirilmiştir. Session uygulaması, mutlak gizlilik ve her türlü gözetimden özgürlük isteyen kişiler için tasarlanmıştır. Session uygulamasında kullanıcılar telefon numarası veya e-posta adresi olmadan hesap oluşturabilir; bu da uygulamanın tamamen anonim olduğu anlamına gelir. Kullanıcılar ağ üzerinden iz bırakmadan güvenle mesaj gönderebilir, dolayısıyla sızdırılacak bir şey olmaz.

Deneyin: [https://getsession.org](https://getsession.org)

### Özet

Uçtan uca Şifreleme önemlidir; çünkü güçlü gizlilik koruması sağlar, veri güvenliğini temelden güçlendirir ve kullanıcıların ağlar ile cihazlar arasında aktarılırken kendi bilgileri üzerinde tam denetimi korumasını mümkün kılar. Böylece dijital çağın kritik kaygılarını ele alır.

## Görsel / Benzetme

Sıradan bir mesajlaşma uygulaması kartpostal gibidir. Yol üzerindeki her postane kartpostalı okuyabilir. Uçtan uca şifrelenmiş bir mesajlaşma uygulaması kilitli bir kutu gibidir ve anahtar yalnızca alıcıdadır. Postane kutuyu taşır, ancak onu açamaz.

Kuantum sonrası koruma yeni türden ikinci bir kilit ekler. Kutuyu açmak isteyen bir hırsızın iki kilidi de açması gerekir.

Zcash memo, korumalı bir ödemenin kilitli kutusunun içine yerleştirilmiş bir note gibidir.

## Sık Yapılan Hatalar

- **E2EE'yi tam anonimlik sanmak.** E2EE, mesaj içeriğini gizler. Uygulamaya bağlı olarak kimin kiminle, ne zaman konuştuğu gibi meta veriler görünür kalabilir. Session ve BisonRelay bu verileri azaltmak üzere tasarlanmıştır.
- **Zcash memoları anlık sohbet gibi kullanmak.** Memo, işlem yayıldıktan ve onaylandıktan, ayrıca alıcının cüzdanı eşitlendikten sonra ulaşır.
- **İşlem başına tek memo olduğunu varsaymak.** Her korumalı çıktının kendine ait 512 baytlık memo alanı vardır.
- **Şeffaf bir ödemede memo beklemek.** Memolar korumalı çıktılarla iletilir. Korumalı veya birleşik bir adrese gönderin.
- **“Kuantum sonrası” ifadesini “tamamlandı” diye yorumlamak.** Signal'ın kuantum sonrası katmanları mesaj anahtarlarını korur. Zcash Zincir üzerindeki korumalı şifreli metinler henüz kuantum sonrası korumaya sahip değildir. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) sayfasına bakın.

## İlgili Sayfalar

- [Memos](/using-zcash/memos): Zcash memoların metin biçimi ve cüzdan desteği.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): Zcash'in bugün kuantum saldırılarına karşı neleri koruduğu.
- [Post-Quantum Security](/zcash-tech/post-quantum-security): kuantum riskinin nasıl işlediği ve Zcash'in buna nasıl hazırlandığı.
- [PGP Encryption](/privacy-tools/pgp-encryption): kendi anahtarlarınızı kullanarak şifrelenmiş e-posta.
- [Tor ve I2P](/privacy-tools/tor-and-i2p): IP adresinizi ve ağ meta verilerinizi gizleyin.
- [Web Browsers](/privacy-tools/web-browsers): gizlilik odaklı tarayıcılar ve kuantum sonrası HTTPS.
