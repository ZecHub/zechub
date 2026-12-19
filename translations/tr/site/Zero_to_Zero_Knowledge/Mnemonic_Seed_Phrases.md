# Zero to Zero Knowledge: Anımsatıcı Kurtarma İfadeleri (Mnemonic Seed Phrases)

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Anımsatıcı kurtarma ifadesi, kurtarma ifadesi olarak da adlandırılır ve cüzdanın tüm anahtarlarını türettiği sırrı kodlayan bir kelime listesidir. Bu ifadeye sahip olan kişi fonları kontrol eder; bu nedenle ifade, kendi kendine saklamanın (self-custody) temelidir. Bu sayfada bir ifadenin nasıl oluşturulduğu, anahtarlara ve adreslere nasıl dönüştüğü ve güvenli biçimde nasıl saklanacağı açıklanmaktadır.

## Kurtarma ifadesi nedir?

Çoğu cüzdan **BIP-39** standardını izler. Bir ifade, entropi (entropy) adı verilen rastgele verilerle başlar. Entropi ne kadar yüksekse ifade o kadar güçlüdür:

| Entropi | Sağlama toplamı | Kelime sayısı |
|---|---|---|
| 128 bit | 4 bit | 12 |
| 256 bit | 8 bit | 24 |

BIP-39, aradaki uzunlukları da tanımlar. Birçok Zcash cüzdanı 24 kelime kullanır; cüzdanınızın hangi uzunlukta bir ifade oluşturduğunu görmek için kontrol edin.

## 12 kelimelik bir ifade nasıl oluşturulur?

1. **Entropi oluşturun.** Cüzdan, güvenli bir rastgele kaynaktan 128 bit üretir.
2. **Sağlama toplamı ekleyin.** Entropiyi SHA-256 ile özetler ve özetin ilk 4 bitini ekler. Sağlama toplamı, geri yükleme sırasında cüzdanın yazım hatalarının çoğunu tespit etmesini sağlar.
3. **11 bitlik gruplara ayırın.** 132 bit (128 + 4), 11 bitlik on iki gruba ayrılır.
4. **Kelimelere dönüştürün.** Her grup, tam olarak 2.048 kelimeden oluşan BIP-39 kelime listesinden bir kelime seçen, 0 ile 2047 arasında bir sayıdır. Kelime listeleri birçok dilde mevcuttur.

Sonuç, yazılıp daha sonra yeniden girilebilen, insanlar tarafından okunabilir bir ifadedir.

## İfadeden seed’e, seed’den adreslere

1. **İfadeden seed’e.** BIP-39, PBKDF2 (HMAC-SHA512, 2.048 tur) kullanarak ifadeyi 64 baytlık (512 bitlik) bir seed’e dönüştürür. İsteğe bağlı olarak bir parola eklenebilir; farklı bir parola tamamen farklı bir cüzdan oluşturur.
2. **Seed’den ana anahtara.** Zcash için ZIP 32, BLAKE2b kullanarak seed’den bir ana anahtar ve Zincir kodu türetir. Zincir kodu, cüzdanın hiyerarşik bir yapıda alt anahtarlar türetmesini sağlar.
3. **Anahtarlardan adreslere.** Cüzdan, her harcama anahtarından eşleşen görüntüleme anahtarlarını ve ihtiyaç duyduğu sayıda ödeme adresini türetir.

Anahtar oluşturma deterministiktir: Aynı ifade, her zaman aynı anahtarları aynı sırayla üretir. Herhangi bir uyumlu cüzdanda kurtarmayı mümkün kılan da budur.

## Zcash'e özgü özellikler

ZIP 32, Zcash'in korumalı havuzları için hiyerarşik anahtar türetimini tanımlar. Anahtarlar bir ağaç yapısında türetildiğinden, ana seed’i açığa çıkarmadan ağacın bir bölümünde **görüntüleme** ve **harcama** yetkileri ayrı ayrı devredilebilir. Cüzdan, bir harcama anahtarından şunları türetir:

- gelen ve giden işlemleri gören bir **tam görüntüleme anahtarı**,
- yalnızca gelen işlemleri gören bir **gelen görüntüleme anahtarı**,
- Sapling ve Orchard havuzları için bir dizi **ödeme adresi**.

Cüzdanlar ayrıca, para üstü almak veya şeffaf fonları otomatik olarak korumalı havuza aktarmak gibi kendi işlemleri için *dahili* adresler de türetir. Bu adresler, gönderenlere verdiğiniz adreslerden ayrıdır.

## Cüzdanın oluşturulma zamanı

Bir Zcash cüzdanının note’larınızı bulmak için blokzinciri taraması gerekir. **Doğum günü yüksekliği (birthday height)**, cüzdanın oluşturulduğu bloktur. Bu bilgiyi ifadeyle birlikte saklayın: Doğru doğum günü yüksekliğiyle geri yükleme, Zincir’in tamamını taramaktan kaçınmanızı sağlar; çok geç bir doğum günü yüksekliğiyle geri yükleme ise fonların gözden kaçmasına yol açabilir.

## Kurtarma ifadesini güvenli biçimde saklama

- **İfadeyi kâğıda veya metale yazın** ve çevrimdışı olarak birden fazla güvenli yerde saklayın.
- **İfadeyi asla paylaşmayın**, bir web sitesine yazmayın veya mesajla göndermeyin. Hiçbir cüzdan ekibinin ya da destek görevlisinin bu ifadeye ihtiyacı yoktur.
- **İfadeyi asla** fotoğrafta, not uygulamasında veya bulut depolama alanında saklamayın.
- **Yedeklemeyi sınayın:** İfadeye güvenmeden önce, az miktarda fon içeren yeni bir cüzdana geri yükleme yapın.
- Bir parola kullanıyorsanız **parolayı ayrı olarak koruyun**; parolayı kaybetmek fonları kaybetmek anlamına gelir.

## Daha fazla okuma

- [ZIP 32: Korumalı Hiyerarşik Deterministik Cüzdanlar](https://zips.z.cash/zip-0032)
- [Zcash Protokol Spesifikasyonu](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Deterministik anahtarlar oluşturmak için anımsatıcı kod](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Fonları kurtarma](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): serinin tamamı
