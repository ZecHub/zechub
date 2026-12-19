# Bir Tüccar Olarak Zcash ile Ödeme Kabul Edin

<span>Başlangıç - 5 dk</span>

Gelirinizi, müşterilerinizin satın aldıklarını veya sipariş geçmişinizi açıklamadan mağazanızda ZEC kabul edin. Şeffaf bir blokzincirde bu bilgilerin üçünü de herkes okuyabilir. Korumalı bir Zcash payment, kimin ödeme yaptığını, kimin aldığını veya tutarın ne kadar olduğunu göstermez; böylece kayıtlarınız size özel kalır.

Bu kılavuz, işletmelerini kamuya açık hâle getirmeden kripto kabul etmek isteyen çevrimiçi mağazalar, hizmet sağlayıcılar ve küçük işletmeler içindir.

## Korumalı ödemeler (shielded payments) tüccarlara neden uygundur

Kamuya açık blokzincirler her satışı kamuya açık bilgiye dönüştürür. Ödeme adresinizi öğrenen herkes gelirinizi, en yoğun günlerinizi ve tekrar gelen müşterilerinizi takip edebilir; ayrıca bir müşterinin satın aldıklarını cüzdan geçmişinin geri kalanıyla ilişkilendirebilir.

Korumalı Zcash payments, göndereni, alıcıyı ve tutarı şifreler. Müşteriler satın aldıklarını gizli tutar ve rakipler gelirlerinizi Zincir üzerinden göremez.

## Gerekenler

- Korumalı Zcash ve birleşik adresleri destekleyen bir cüzdan. [cüzdan dizinine](/wallets) bakın.
- Ödeme bilgilerini gösterme yöntemi: Az sayıda sipariş için manuel bir süreç veya yoğun bir mağaza için ödeme aracısı.
- Her ödemeyi bir siparişle eşleştirmenin basit bir yolu.

## Ödemeleri kabul etme

### Adım 1: Ödeme akışınızı seçin

Haftada birkaç sipariş için bir cüzdan yeterlidir. Çevrimiçi bir mağaza için faturayı oluşturan ve ödemeyi sizin yerinize kontrol eden bir aracı kullanın. [BTCPay Server Zcash eklentisi](/guides/btcpayserver-zcash-plugin) ve wikide listelenen [ödeme aracıları](/payment-processors), korumalı ödemeleri destekler.

### Adım 2: Korumalı bir alıcı adresi oluşturun

Korumalı bir alıcı içeren birleşik bir adres oluşturun ve bu adresi şeffaf adreslerden ayrı tutun. Cüzdanınız her sipariş için yeni bir adres oluşturabiliyorsa bu özelliği kullanın. Böylece her siparişin kendine ait bir adresi olur ve ek araçlara gerek kalmadan ödemeleri birbirinden ayırabilirsiniz.

### Adım 3: Açık ödeme talimatları gösterin

Her sipariş için müşteriye şunları verin:

- Adresi metin ve QR kodu olarak
- ZEC cinsinden tam tutarı ve belirtilen fiyatın ne kadar süre geçerli olduğuna dair bir notu
- Memo eklemelerini istiyorsanız bir sipariş referansını

### Adım 4: Ödemeleri siparişlerle eşleştirin

Güvenilirlik sırasına göre şu yöntemlerden birini kullanın:

- Her sipariş için ayrı bir adres
- Her sipariş için benzersiz bir tutar
- Sipariş kimliğini içeren bir memo; örneğin Sipariş #4821

Gönderenlerin memo eklemesi zorunlu değildir; bu nedenle yalnızca memolara güvenmeyin.

### Adım 5: Ödemeyi onaylayın

Gelen korumalı ödemeyi görmek ve siparişle eşleştirmek için cüzdanınızı veya ödeme aracınızı takip edin. Zcash yaklaşık her 75 saniyede bir blok üretir. Ürünü göndermeden önce kaç onay bekleyeceğinize karar verin ve yüksek tutarlı siparişler için daha fazla onay isteyin.

### Adım 6: Kayıtlarınızı tutun

Hesaplarınızı yönetmek için defterinizi açıklamanız gerekmez. Bir görüntüleme anahtarı (viewing key), muhasebeciye gelen ödemelere salt okunur erişim sağlar ve muhasebecinin paranızı harcamasına izin vermez. [kayıt tutma kılavuzu](/zcash-use-cases/keeping-records-with-shielded-zec) bunun nasıl ayarlanacağını açıklar.

## Kaçınılması Gereken Yaygın Hatalar

- **Şeffaf bir adrese ödeme kabul etmek.** Tutarlar ve geçmiş kamuya açık hâle gelir.
- **İşlem kimliklerini veya ödeme kanıtlarını kamuya açık yerlerde paylaşmak.** Paylaşılan bir kanıt, bir müşteriyi belirli bir ödemeyle ilişkilendirebilir.
- **Müşteri kimliğini zincir üstü verilerle ilişkilendirmek.** Sipariş bilgilerini kamuya açık paylaşımlarda değil, kendi sisteminizde tutun.
- **Yalnızca memolara güvenmek.** Müşteriler memoları unutabilir; bu nedenle memoları siparişe özel adreslerle veya tutarlarla birlikte kullanın.
- **Korumalı geliri şeffaf adreslere göndermek.** Bu, para hareket ettiğinde tutarı açığa çıkarır.

## İlgili

- [Cüzdanlar](/wallets)
- [Ödeme aracıları](/payment-processors)
- [Zcash payment](/start-here/who-can-see-your-zcash-payment) işlemlerinizi kimler görebilir?

## İlerleme

**8 adımdan 4. adım**

Artık işletmeniz için gizli ödeme akışları oluşturabilirsiniz.

## Sonraki Adım

- [Gizli Bir Topluluk Hazinesi Oluşturun](/zcash-use-cases/private-community-treasury)
