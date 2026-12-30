# Gazeteciler için Gizlilik Kurulumu Zcash

<span>Orta Seviye - 8 dk</span>

Bir kaynağı veya projeyi açığa çıkarmadan hassas işler için ödeme yapın ve ödeme alın; kimin kime, ne zaman ve ne kadar ödeme yaptığını gösteren herkese açık bir kayıt bırakmayın. Bu kılavuz gazeteciler, araştırmacılar, aktivistler ve ödemeleri bir kaynağı ya da projeyi açığa çıkarabilecek diğer herkes içindir.

> Korumalı (shielded) Zcash, ödemelerin ayrıntılarını blokzincirde (blockchain) gizler. Ağda kim olduğunuzu, bir borsanın sizin hakkınızda neler bildiğini veya cihazınızda neler bulunduğunu gizlemez. Buna güvenmeden önce aşağıdaki sınırları okuyun.

## Şeffaf kripto hassas işler için neden risklidir?

Şeffaf bir blokzincirde, adreslerinizden birini öğrenen herkes paranın izini sürebilir: Kimin size ödeme yaptığını, kime ödeme yaptığınızı, ne zaman ve ne kadar ödeme yapıldığını görebilir. Bir gazeteci için bu, bir düşmanı kaynağa, serbest çalışan birine veya müşteriye yönlendirebilir. Korumalı Zcash payments, göndereni, alıcıyı ve tutarı şifreleyerek Zincir’i izleyenlerin bunların hiçbirini öğrenememesini sağlar.

## Korumalı özellik neleri korumaz?

- **Ağ konumunuzu.** Cüzdanınız (wallet), eşitlenmek için bir sunucuya bağlanır ve bu sunucu IP adresinizi görebilir. Cüzdanınızı Tor üzerinden veya güvenilir bir VPN ile yönlendirmeyi değerlendirin.
- **Borsa hesabınızı.** Kimliğinizi doğrulayan bir borsa, ZEC yatırdığınızda veya çektiğinizde ve hangi tutarda işlem yaptığınızı bilir.
- **Cihazınızı.** Kilidi açılmış telefonunuza veya bilgisayarınıza ya da kurtarma ifadenize erişimi olan herkes cüzdanınızı görebilir.
- **Zincir dışı söylediklerinizi.** Bir ödeme hakkında paylaşım yapmak veya bunu herkese açık şekilde doğrulamak, sizi ödemeyle ilişkilendirir.

## Gerekenler

- Korumalı Zcash desteği olan bir cüzdan. [cüzdan dizinine](/wallets) bakın.
- Uçtan uca şifrelenmiş bir mesajlaşma uygulaması gibi, blokzincir dışında güvenli bir iletişim kanalı.
- Güçlü bir parola ile korunan bir cihaz ve kurtarma ifadenizin şifrelenmiş bir yedeği.

## Kurulum

### 1. Adım: Yalnızca bu iş için bir cüzdan kullanın

Yalnızca hassas işler için kullanacağınız bir cüzdan bulundurun. Bunu kişisel harcamalarınız için kullandığınız cüzdanla karıştırmayın ve bu cüzdanla adınıza bağlı cüzdanlar arasında para aktarmayın.

### 2. Adım: Yalnızca korumalı adreslerde işlem yapın

Korumalı alıcısı olan birleşik bir adres kullanın ve korumalı adresten korumalı adrese gönderim yapın. Her iki taraftaki şeffaf bir işlem (transaction), tutarı herkese açık Zincir’e taşır.

### 3. Adım: Kaynaklara dikkatle ödeme yapın

- Korumalı bakiyenizden kaynağın korumalı adresine gönderim yapın.
- Her kişi için yeni bir adres kullanın; böylece bir ödeme diğeriyle ilişkilendirilemez.
- Sonradan tanınabilecek düzenli zamanlamalardan ve tutarlardan kaçının.

### 4. Adım: Memo’ları tarafsız tutun

Memo’lar şifrelenir, ancak alıcının cüzdanına veya görüntüleme anahtarına (viewing key) sahip olan herkes bunları okuyabilir. Memo’ya asla ad, konum veya hassas ayrıntılar yazmayın. Gerekirse tarafsız bir referans kullanın.

### 5. Adım: İyi operasyonel güvenlik uygulamalarını izleyin

- Kimliğinizi cüzdandan uzak tutun: Adresle ilişkili bir ad, e-posta veya kullanıcı adı kullanmayın.
- Ödemeleri herkese açık olarak doğrulamayın veya onlar hakkında konuşmayın.
- Ödeme ayrıntıları üzerinde blokzincir üzerinden değil, güvenli kanalınız aracılığıyla anlaşın.
- Kurtarma ifadenizi çevrimdışı yedekleyin ve cihazlarınızdan uzakta tutun.

## Kaçınılması Gereken Yaygın Hatalar

- **Şeffaf adresler kullanmak.** Tutarlar ve işlem geçmişi herkese açık hâle gelir.
- **Birden fazla kaynak için aynı adresi yeniden kullanmak.** Bu, ödemeleri birbiriyle ilişkilendirir.
- **Memo’lara hassas veriler yazmak.** Cüzdana erişimi olan herkes bunları okuyabilir.
- **Cüzdanı herkese açık kimliğinizle ilişkilendirmek.** Herkese açık tek bir paylaşım gizliliğinizi ortadan kaldırabilir.
- **Cüzdana doğrudan kimlik doğrulaması yapılmış bir borsadan para aktarmak.** Borsa, paranın nereye gittiğini görebilir.

## İlgili

- [Zcash payment](/start-here/who-can-see-your-zcash-payment) adresinizi kimler görebilir?
- [Kimliğinizi İlişkilendirmeden Para Gönderin](/zcash-use-cases/send-money-without-linking-identity)
- [Cüzdanlar](/wallets)

## İlerleme

**8. Adım / 8**

Önerilen yolu tamamladınız ve Zcash gerçek durumlarda gizlice nasıl kullanacağınızı öğrendiniz.

## Sonraki Adım

- [Tüm kullanım alanlarını keşfedin](/zcash-use-cases/about)
