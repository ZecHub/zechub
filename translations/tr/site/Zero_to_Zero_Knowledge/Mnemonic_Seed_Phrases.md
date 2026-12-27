# Zero to Zero Knowledge: Anımsatıcı Kurtarma İfadeleri

**Seri:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Kurtarma ifadesi olarak da adlandırılan anımsatıcı kurtarma ifadesi, cüzdanın tüm anahtarlarını türettiği gizli bilgiyi kodlayan bir sözcük listesidir. İfadeyi elinde bulunduran kişi fonları kontrol eder; bu nedenle ifade, kendi saklamanızın temelidir. Bu sayfada ifadenin nasıl oluşturulduğu, anahtarlara ve adreslere nasıl dönüştüğü ve nasıl güvenle saklanacağı açıklanmaktadır.

## Kurtarma ifadesi nedir

Çoğu cüzdan **BIP-39** standardını izler. İfade, entropi adı verilen rastgele verilerden oluşturulur. Entropi ne kadar fazlaysa ifade o kadar güçlü olur:

| Entropi | Sağlama toplamı | Sözcük sayısı |
|---|---|---|
| 128 bit | 4 bit | 12 |
| 256 bit | 8 bit | 24 |

BIP-39, aradaki uzunlukları da tanımlar. Birçok Zcash cüzdan 24 sözcük kullanır; cüzdanınızın hangi uzunlukta ifade oluşturduğunu kontrol edin.

## 12 sözcüklü ifade nasıl oluşturulur

1. **Entropi oluşturun.** Cüzdan, güvenli bir rastgele sayı kaynağından 128 bit üretir.
2. **Sağlama toplamı ekleyin.** Entropi, SHA-256 ile özetlenir ve özetin ilk 4 biti eklenir. Sağlama toplamı, geri yükleme sırasında cüzdanın yazım hatalarının çoğunu saptamasını sağlar.
3. **11 bitlik gruplara ayırın.** 132 bit (128 + 4), 11 bitlik on iki gruba bölünür.
4. **Sözcüklere eşleyin.** Her grup, tam 2.048 sözcükten oluşan BIP-39 sözcük listesinden bir sözcük seçen 0 ile 2047 arasında bir sayıdır. Sözcük listeleri çeşitli dillerde bulunur.

Sonuç, yazılabilen ve daha sonra yeniden girilebilen, insanlarca okunabilir bir ifadedir.

## İfadeden kurtarma anahtarına, oradan adreslere

1. **İfadeden kurtarma anahtarına.** BIP-39, ifadeyi PBKDF2 (HMAC-SHA512, 2.048 tur) ile 64 baytlık (512 bit) bir kurtarma anahtarına dönüştürür. İsteğe bağlı bir parola ifadeye eklenebilir; farklı bir parola ifadesi tamamen farklı bir cüzdan oluşturur.
2. **Kurtarma anahtarından ana anahtara.** Zcash için ZIP 32, BLAKE2b kullanarak kurtarma anahtarından bir ana anahtar ve bir Zincir kodu türetir. Zincir kodu, cüzdanın hiyerarşik biçimde alt anahtarlar türetmesini sağlar.
3. **Anahtarlardan adreslere.** Cüzdan, her harcama anahtarından eşleşen görüntüleme anahtarlarını ve ihtiyaç duyduğu sayıda ödeme adresini türetir.

Anahtar üretimi belirlenimlidir: Aynı ifade, aynı anahtarları her zaman aynı sırayla üretir. Herhangi bir uyumlu cüzdanda kurtarmayı mümkün kılan da budur.

## Zcash'e özgü özellikler

ZIP 32, Zcash korumalı havuzları için hiyerarşik anahtar türetimini tanımlar. Anahtarlar bir ağaç yapısında türetildiğinden, ana kurtarma anahtarı açığa çıkarılmadan ağacın bir bölümü için **görüntüleme** ve **harcama** yetkileri ayrı ayrı devredilebilir. Cüzdan, bir harcama anahtarından şunları türetir:

- gelen ve giden işlemleri gören bir **tam görüntüleme anahtarı**,
- yalnızca gelen işlemleri gören bir **gelen görüntüleme anahtarı**,
- Sapling ve Orchard havuzları için bir **ödeme adresleri kümesi**.

Cüzdanlar ayrıca para üstü almak veya şeffaf fonları otomatik olarak korumalı havuza aktarmak gibi kendi işlemlerinde kullanmak üzere, gönderenlere verdiğiniz adreslerden ayrı *dahili* adresler de türetir.

## Cüzdanın oluşturulma zamanı

Bir Zcash cüzdanın note’larınızı bulmak için blokzinciri taraması gerekir. **Doğum günü yüksekliği**, cüzdanın oluşturulduğu bloktur. Bunu kurtarma ifadenizle birlikte saklayın: Doğru doğum günüyle geri yükleme, tüm Zincir'i taramayı önler; çok geç bir doğum günüyle geri yükleme ise fonların gözden kaçmasına neden olabilir.

## Kurtarma ifadesini güvenle saklama

- **Kağıda veya metale yazın** ve çevrimdışı olarak birden fazla güvenli yerde saklayın.
- **Asla paylaşmayın**, bir web sitesine yazmayın veya mesajla göndermeyin. Hiçbir cüzdan ekibinin veya destek görevlisinin buna ihtiyacı yoktur.
- **Asla fotoğrafta, not uygulamasında veya bulut depolamada saklamayın.**
- **Yedeklemeyi sınayın:** Ona güvenmeden önce küçük bir miktarla yeni bir cüzdana geri yükleyin.
- Bir parola ifadesi kullanıyorsanız **onu ayrı olarak koruyun**; kaybederseniz fonlarınızı da kaybedersiniz.

## Daha fazla okuma

- [ZIP 32: Korumalı Hiyerarşik Deterministik Cüzdanlar](https://zips.z.cash/zip-0032)
- [Zcash Protokol Belirtimi](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Belirlenimci anahtarlar üretmek için anımsatıcı kod](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Fonları kurtarma](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): serinin tamamı
