# Korumalı (shielded) ZEC ile kayıt tutma

<span>Başlangıç - 6 dk</span>

Korumalı ZEC herkese karşı gizlidir, size karşı değil. Cüzdanınız tüm işlem (transaction) geçmişinizi gösterebilir ve bir görüntüleme anahtarı (viewing key), bu geçmişi kendi koşullarınıza göre bir muhasebeciyle paylaşmanıza olanak tanır. Tek bir işlemi bile herkese açık hâle getirmeden kayıtlarınızı düzenli tutabilir ve gelirinizi bildirebilirsiniz.

Bu kılavuz, ödemelerini ZEC ile alan serbest çalışanlar ve küçük işletmeler ile muhasebeci veya vergi işlemleri için kayıt hazırlaması gereken herkes içindir.

## İhtiyacınız Olanlar

- Tüm işlem geçmişinizi ve memo’larınızı gösteren bir cüzdan. [cüzdan dizinine](/wallets) göz atın.
- Kayıt defterinizi tutmak için bir elektronik tablo veya muhasebe aracı.
- Etiketleyebileceğiniz ödemelere açık bir [memo](/using-zcash/memos) ekleme alışkanlığı.

## Kayıtlarınızı nasıl tutabilirsiniz

### 1. Adım: Bir memo biçimi üzerinde anlaşın

Korumalı bir işlem, şifrelenmiş bir memo içerebilir. Bunu kayıt defterinizde bir kalem olarak kullanın: Fatura numarası, proje kodu veya mart kirası gibi kısa bir not. Ödemeleri daha sonra faturalarla kolayca eşleştirebilmek için müşterilerinizle, örneğin yalnızca fatura numarasını içeren bir biçim üzerinde anlaşın. Cüzdana veya bir görüntüleme anahtarına erişimi olan herkes bunları okuyabileceğinden, memolara hassas bilgiler eklemeyin.

### 2. Adım: Müşterileri ve kullanım amaçlarını ayırın

Her müşteri veya kullanım amacı için farklı bir adres kullanın. Böylece ödeme akışları geçmişinizde birbirinden ayrı kalır ve yıl sonunda bunları ayıklamak zorunda kalmazsınız.

### 3. Adım: Geçmişinizi düzenli olarak gözden geçirin

Cüzdanınız, korumalı işlemlerinizin şifresini çözen anahtarları tutar; bu sayede her ödemenin tarihini, tutarını, yönünü ve memo’sunu görebilirsiniz. Hataları bağlamı hâlâ hatırlarken fark edebilmek için geçmişinizi yalnızca yıl sonunda değil, her ay gözden geçirin.

### 4. Adım: Her ödemeyi kayıtlarınıza ekleyin

Her ödeme için şunları kaydedin:

- Tarih ve saat
- ZEC cinsinden tutar
- O tarihte kendi para biriminizdeki değeri ve kullandığınız fiyat kaynağı
- Memo veya fatura referansı
- İşlem kimliği

### 5. Adım: Dönem bazında toplam alın

İhtiyaç duyduğunuz herhangi bir dönem için (ay, çeyrek veya yıl) aldığınız ve gönderdiğiniz tutarları toplayın. Tutarlı memolar, ödemeleri yalnızca tarihe ve tutara göre değil, kullanım amacına göre de gruplandırmanızı sağlar.

### 6. Adım: Görüntüleme anahtarı kullanarak muhasebecinizle paylaşın

Başka birinin etkinliğinizi görmesi gerektiğinde, bir [görüntüleme anahtarı](/zcash-tech/viewing-keys) paylaşın. Tam görüntüleme anahtarı salt okunurdur: Hesaba ait gelen ve giden işlemleri, tutarları ve memoları gösterir ancak paranızı hareket ettiremez. Buna seçici açıklama denir. Muhasebeciniz ihtiyaç duyduğu bilgileri görür, paranız kontrolünüzde kalır ve kamuoyu hiçbir şey göremez. Harcama anahtarınızı veya kurtarma ifadenizi asla paylaşmayın.

## Vergiler hakkında bir not

Vergi kuralları ülkeye göre değişir ve zaman içinde güncellenir; bu nedenle burada verilenler vergi tavsiyesi değil, genel bilgilerdir. Pek çok yerde kripto para almak veya elden çıkarmak vergi sonuçları doğurabilir ve aldığınız şeyi, ne zaman aldığınızı ve o sıradaki değerini kaydetmeniz beklenebilir. Korumalı Zcash, bu yükümlülükleri yerine getirmenize engel olmaz: Eksiksiz ve gizli kayıtlar tutabilir, yetkili kurumunuzun istediği dönem için toplam alabilir ve bunları bir görüntüleme anahtarıyla açıklayabilirsiniz. Sizin için hangi kuralların geçerli olduğundan emin değilseniz, ülkenizdeki yetkin bir uzmana danışın.

## Kaçınılması Gereken Yaygın Hatalar

- **Memo eklememek.** Yıl sonunda elinizde bağlamı olmayan tutarlar kalır.
- **Her şey için aynı adresi kullanmak.** Bu, müşterileri ve kullanım amaçlarını ayırmayı zorlaştırır.
- **Vergi dönemini beklemek.** Bütün bir yılı tek seferde gözden geçirmek yavaştır ve hata yapma olasılığını artırır.
- **Harcama anahtarı paylaşmak.** Muhasebecinin ihtiyacı olan tek şey salt okunur bir görüntüleme anahtarıdır.

## İlgili Konular

- [Memolar](/using-zcash/memos): Şifrelenmiş memoların nasıl çalıştığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys): Salt okunur erişimin nasıl dışa aktarılıp paylaşılacağı
- [Serbest Çalışanlar için Gizlilik Ayarları](/zcash-use-cases/freelance-privacy-setup): Geliri gizli olarak alma ve kayıt tutmadan önce atılacak adım
