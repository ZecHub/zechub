# Zcash ile Bir İşletme Olarak Ödeme Kabul Edin

<span>Başlangıç - 5 dakika</span>

Mağazanızda, gelirinizi, müşterilerinizin satın aldıklarını veya sipariş geçmişinizi açıklamadan ZEC kabul edin. Şeffaf bir blokzincirde bu üç bilginin tamamını herkes okuyabilir. Korumalı bir Zcash payment, kimin ödeme yaptığı, kimin ödeme aldığı veya tutarın ne olduğu hakkında hiçbir bilgi göstermez; böylece kayıtlarınız size özel kalır.

Bu kılavuz, işlerini kamuya açmadan kripto para kabul etmek isteyen çevrimiçi mağazalar, hizmet sağlayıcılar ve küçük işletmeler içindir.

## Korumalı ödemeler işletmelere neden uygundur

Kamuya açık blokzincirler her satışı herkese açık bilgiye dönüştürür. Ödeme adresinizi öğrenen herkes gelirinizi, en yoğun günlerinizi ve tekrar gelen müşterilerinizi takip edebilir; ayrıca bir müşterinin satın aldığını cüzdan geçmişinin geri kalanıyla ilişkilendirebilir.

Korumalı Zcash payments, göndericiyi, alıcıyı ve tutarı şifreler. Müşteriler satın aldıklarını gizli tutar ve rakipler gelirlerinizi Zincir üzerinden göremez.

## Gerekenler

- Korumalı Zcash ve birleşik adresleri destekleyen bir cüzdan. [cüzdan dizinine](/wallets) bakın.
- Ödeme bilgilerini göstermek için bir yöntem: Birkaç sipariş için elle yürütülen bir süreç veya yoğun bir mağaza için bir ödeme işlemcisi.
- Her ödemeyi bir siparişle eşleştirmenin basit bir yolu.

## Ödemeler nasıl alınır

### Adım 1: Ödeme akışınızı seçin

Haftada birkaç sipariş için bir cüzdan yeterlidir. Çevrimiçi bir mağaza için faturayı oluşturan ve ödemeyi sizin yerinize kontrol eden bir işlemci kullanın. Hem [BTCPay Server Zcash eklentisi](/guides/btcpayserver-zcash-plugin) hem de wiki'de listelenen [ödeme işlemcileri](/payment-processors) korumalı ödemeleri destekler.

### Adım 2: Korumalı bir alıcı adresi oluşturun

Korumalı bir alıcı içeren birleşik bir adres oluşturun ve bunu şeffaf adreslerden ayrı tutun. Cüzdanınız her sipariş için yeni bir adres oluşturabiliyorsa bunu kullanın. Böylece her siparişin kendine ait bir adresi olur ve ek araçlara gerek kalmadan ödemeleri ayırt edebilirsiniz.

### Adım 3: Açık ödeme talimatları verin

Her sipariş için müşteriye şunları verin:

- Adresin metin hâlini ve QR kodunu
- ZEC cinsinden kesin tutarı ve belirtilen fiyatın ne kadar süre geçerli olduğuna dair bir notu
- Memo eklemelerini istiyorsanız sipariş referansını

### Adım 4: Ödemeleri siparişlerle eşleştirin

Güvenilirlik sırasına göre şu yöntemlerden birini kullanın:

- Her sipariş için ayrı bir adres
- Her sipariş için benzersiz bir tutar
- Sipariş numarasını taşıyan bir memo; örneğin, Sipariş #4821

Göndericilerin memo eklemesi gerekmez; bu nedenle yalnızca memolara güvenmeyin.

### Adım 5: Ödemeyi onaylayın

Gelen korumalı ödemeyi görmek ve siparişle eşleştirmek için cüzdanınızı veya işlemcinizi takip edin. Zcash yaklaşık her 25 saniyede bir blok üretir. Gönderimden önce kaç onay bekleyeceğinize karar verin ve yüksek tutarlı siparişler için daha fazla onay isteyin.

### Adım 6: Kayıtlarınızı tutun

Hesaplarınızı yönetmek için defterinizi açığa çıkarmanız gerekmez. Görüntüleme anahtarı, muhasebeciye gelen ödemelere salt okunur erişim sağlar ve paranızı harcamasına izin vermez. [kayıt tutma kılavuzu](/zcash-use-cases/keeping-records-with-shielded-zec) bu ayarın nasıl yapılacağını açıklar.

## Kaçınılması gereken yaygın hatalar

- **Şeffaf bir adreste ödeme kabul etmek.** Tutarlar ve geçmiş herkese açık hâle gelir.
- **İşlem kimliklerini veya ödeme kanıtlarını herkese açık paylaşmak.** Paylaşılan bir kanıt, müşteriyi belirli bir ödemeyle ilişkilendirebilir.
- **Müşteri kimliğini zincir üstü verilerle ilişkilendirmek.** Sipariş ayrıntılarını herkese açık gönderilerde değil, kendi sisteminizde tutun.
- **Yalnızca memolara güvenmek.** Müşteriler memo eklemeyi unutabilir; bu nedenle memoları siparişe özel adresler veya tutarlarla birlikte kullanın.
- **Korumalı geliri şeffaf adreslere göndermek.** Para hareket ettiğinde tutar açığa çıkar.

## İlgili

- [Cüzdanlar](/wallets)
- [Ödeme işlemcileri](/payment-processors)
- [Zcash payment işlemlerinizi kim görebilir?](/start-here/who-can-see-your-zcash-payment)

## İlerleme

**8 adımın 4'ü**

Artık işletmeniz için özel ödeme akışları yürütebilirsiniz.

## Sonraki Adım

- [Özel bir topluluk hazinesi yönetin](/zcash-use-cases/private-community-treasury)
