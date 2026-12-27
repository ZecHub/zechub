<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Düzenleme Sayfası"/>
</a>

# Self-Custody, Basitçe Açıklanıyor

## Kısaca

- **Self-custody**, ZEC cüzdanınızın anahtarlarını elinizde tutmanız ve arada hiçbir borsa ya da şirketin olmaması demektir.
- Genellikle 24 kelimeden oluşan **kurtarma ifadeniz (seed phrase)** cüzdanınızın *ta kendisidir*. Telefonunuz yalnızca ona açılan bir penceredir.
- İki şeyi not edin: **kurtarma ifadesini** ve cüzdanın **doğum yüksekliğini (birthday height)**. İkisini de çevrimdışı saklayın.
- Hiç kimse kurtarma ifadenizi sıfırlayamaz. İfadeyi ve cihazı kaybederseniz fonlarınız gider. Başka biri ifadeyi ele geçirirse fonlarınız onun olur.
- Tek başına self-custody, ZEC gizliliğini sağlamaz. **Korumalı ZEC** desteği olan bir cüzdan seçin.

---

## Bu kimin için

- ZEC varlıklarını ilk kez bir borsadan taşıyan herkes
- Kendilerine 24 kelime gösterilip “yedeklerini alın” denmiş yeni cüzdan kullanıcıları
- Telefon cüzdanı, donanım cüzdanı kullanma ya da fonları borsada bırakma arasında seçim yapan herkes

<br/>

## Anahtarlar kimin elinde?

2019'un başlarında 115.000 kişi, kripto paralarının aslında kendilerine ait olmadığını fark etti.

QuadrigaCX kurucusu Gerald Cotten Hindistan'da hayatını kaybetmişti. Bildirildiğine göre borsanın soğuk cüzdanlarına erişimi olan tek kişi oydu. Müşteriler paralarını çekmeye çalıştığında bir sorunla karşılaştı: Başka hiç kimse cüzdanlara erişemiyordu.

Yaklaşık 250 milyon Kanada doları borç vardı. Cüzdanların sonunda boş olduğu ve fonların ölümünden aylar önce çekildiği anlaşıldı.

Rahatsız edici olan yalnızca bir borsanın çökmesi değildi. Binlerce kişinin paralarının anahtarlarını başka birine emanet etmiş olmasıydı.

Zcash, paranızı kimsenin görememesi için on yıl harcadı. Başka biri paranızı kontrol ediyorsa bunların hiçbir önemi kalmaz.

<br/>

## Self-custody ne demektir?

ZEC varlıklarınız bir borsadayken anahtarlar borsanın elindedir. Sizin bir hesap bakiyeniz ve bir vaadiniz vardır. Borsa çekimleri dondurur, saldırıya uğrar ya da kapanırsa erişiminiz onlara bağlıdır.

Self-custody'de anahtarlar, sizin kontrol ettiğiniz bir cüzdanda bulunur. Hiç kimse fonlarınızı donduramaz veya bir ödemeyi engelleyemez.

Gizlilik açısından da önemlidir. Borsa bakiyeleri genellikle şeffaftır ve kimliğinize bağlıdır. Bu nedenle korumalı gizlilik, ancak ZEC varlıklarınız kontrolünüzdeki korumalı bir cüzdana geçtiğinde başlar. Bkz. [Korumalı Zcash, Basitçe Açıklanıyor](/start-here/shielded-zcash-explained-simply).

Bunun karşılığında sorumluluk size geçer. Arada bir şirket olmadığında “şifremi unuttum” düğmesi de yoktur.

<br/>

## Size uygun dengeyi seçin

ZEC varlıklarını tutmanın her yolu başarısız olabilir. Seçim yapmadan önce her birinin nasıl başarısız olabileceğini öğrenin.

| Seçenek | Artıları | Eksileri |
|---|---|---|
| **Exchange** (custodial) | Alım satım kolaydır. Şifre sıfırlama ve destek sunulur | Self-custody değildir. Borsa fonları dondurabilir, kaybedebilir veya kötüye kullanabilir. Genellikle şeffaftır ve kimliğinize bağlıdır |
| **Hot wallet** (phone or computer app) | Ücretsizdir ve kurulumu hızlıdır. Günlük korumalı ödemeler için uygundur | Cihazınız kadar güvenlidir. Kötü amaçlı yazılım, hırsızlık veya yedeği olmayan kayıp bir telefon her şeyinizi kaybetmenize yol açabilir |
| **Hardware wallet** (cold) | Anahtarlar internete bağlı bir cihaza hiç değmez. Daha büyük birikimler için uygundur | Ücretlidir. Kuruluma ek adımlar getirir. Birçok model yalnızca şeffaf ZEC desteği sunar |

Self-custody'de en sık karşılaşılan sorunlar kurtarma ifadesinin kaybolması, çalınması ve kelimelerinizi “doğrulamanızı” isteyen bir kimlik avı sitesidir. Aşağıdaki her şey bu üç durumdan kaçınmaya yöneliktir.

<br/>

## Kurtarma ifadeniz cüzdanınızdır

Bir cüzdan oluşturduğunuzda size **kurtarma ifadesi (seed phrase)**, diğer adıyla kurtarma ifadesi gösterilir. Çoğu Zcash cüzdanında bu ifade 24 kelimeden oluşur; bazılarında 12 kelime kullanılır. Cüzdanınızdaki her anahtar ve adres bu kelimelerden türetilir.

Bu nedenle telefonunuz aslında cüzdanınız değildir. Telefon bozulursa yeni bir cihaza cüzdan yükler, aynı kelimeleri girersiniz ve fonlarınız geri gelir. Kelimelerinizi başka biri girerse fonlarınızı o alır.

Kelimelerin anahtarlara nasıl dönüştüğünü görmek için [Anımsatıcı Kurtarma İfadeleri](/zero-to-zero-knowledge/mnemonic-seed-phrases) başlıklı yazıyı okuyun.

<br/>

## Neleri not etmelisiniz?

| Not edin | Nedeni |
|---|---|
| **Kurtarma ifadesini**, sırasıyla ve tam yazımıyla | Fonlarınızı uyumlu herhangi bir cüzdanda geri yükler |
| **Doğum yüksekliğini**, yani cüzdanın oluşturulduğu blok yüksekliğini | Geri yüklenen cüzdana taramaya nereden başlayacağını söyler. Bu bilgi olmadan geri yükleme çok daha uzun sürebilir |
| **Hangi cüzdan uygulamasını kullandığınızı** | Aynı uygulamada geri yüklemeniz gerekirse veya cüzdan için özel bir kurtarma yöntemi gerekirse yardımcı olur |

Zcash cüzdanları korumalı ödemelerinizi bulmak için blokzinciri taramak zorundadır; bu yüzden doğum yüksekliği önemlidir. Birçok cüzdan bu bilgiyi kurtarma ifadesinin yanında gösterir. Bu bilgi yoksa daha eski bir tahmin kullanmak, çok geç bir yüksekliği tahmin etmekten daha yavaştır ama daha güvenlidir.

<br/>

## Yedek nasıl alınır?

**Yapın:**

- Elle kâğıda yazın veya metale damgalayın.
- **Ayrı ve güvenli iki yerde** kopyalarını saklayın. Böylece tek bir yangın, sel ya da taşınma her iki kopyayı da etkileyemez.
- Cüzdan doğrulamanızı istediğinde her kelimeyi kontrol edin.
- Yedeğinizi sınamak isterseniz, cüzdan yalnızca az miktarda fon tutarken, zaten güvendiğiniz bir cihazda geri yükleyin.

**Yapmayın:**

- Fotoğrafını çekmeyin veya ekran görüntüsünü almayın.
- Bulut notlarına, e-postaya, sohbet uygulamalarına ya da bilgisayarınızdaki bir belgeye kaydetmeyin.
- Herhangi bir web sitesine, forma veya “cüzdan doğrulayıcıya” yazmayın.
- Kimseyle paylaşmayın. Gerçek destek çalışanları, moderatörler ve geliştiriciler bunu **asla** istemez. Kurtarma ifadenizi isteyen herkes dolandırıcıdır.
- Doğum yüksekliğini atlamayın. Geri yükleme yine çalışır ama çok daha uzun sürebilir.

<br/>

## Donanım cüzdanlarıyla hangi korumalı cüzdanlar çalışır?

Her cüzdan korumalı ZEC tutamaz; bu, özellikle donanım cüzdanlarında önemlidir. Aralık 2026 itibarıyla ZecHub [cüzdan listesi](/using-zcash/wallets), Trezor ve SafePal ile Trust Wallet, Exodus ve Coinomi gibi çoklu coin uygulamalarının yalnızca şeffaf ZEC desteği sunduğunu gösteriyor. Keystone, Zodl gibi korumalı bir cüzdanla eşleştirildiğinde korumalı ZEC desteği sunar; Ledger ise Ledger Wallet Desktop üzerinden bunu destekler. Destek durumu değişebilir. Bu nedenle seçim yapmadan önce cüzdan listesindeki **havuzlar** satırını kontrol edin ve **Ironwood** arayın.

Donanım cüzdanı kurulumları için [Keystone ile Zodl](/guides/keystone-zashi), [Ledger korumalı ZEC](/guides/ledger-shielded-zec) ve [Korumalı soğuk imzalama](/zcash-tech/shielded-cold-signing) sayfalarına bakın.

<br/>

## Yedek neleri kapsamaz?

- **Görüntüleme anahtarı yedek değildir.** Bakiyenizi ve geçmişinizi gösterir ama harcama yapamaz. Bkz. [Görüntüleme Anahtarları](/zcash-tech/viewing-keys).
- **Eski cüzdanlar için özel bir kurtarma yöntemi gerekebilir.** Buna `wallet.dat` dosyaları ile eski Sprout veya Sapling kurulumları dahildir. Bkz. [Fonları Geri Kurtarma](/using-zcash/recovering-funds).

<br/>

## Bir şeyler ters giderse

- **Telefon kaybolur veya bozulursa:** Yeni bir cihaza cüzdan yükleyin, kurtarma ifadenizi kullanarak geri yükleyin ve doğum yüksekliğini girin. Eski telefona herhangi biri erişebildiyse fonlarınızı yeni bir kurtarma ifadesiyle oluşturduğunuz yepyeni bir cüzdana taşıyın.
- **Kurtarma ifadesi görülmüş veya kopyalanmış olabilir:** Çalınmış gibi kabul edin. Hemen yeni bir kurtarma ifadesiyle yeni bir cüzdan oluşturun ve her şeyi bu cüzdana taşıyın.
- **Kurtarma ifadesini kaybettiniz ama telefon hâlâ sizdeyse:** Cüzdanı açın ve hâlâ yapabiliyorken kurtarma ifadesini şimdi yeniden not edin. Uygulama ifadeyi göstermiyorsa yeni bir cüzdan oluşturun, yedeğini düzgünce alın ve fonlarınızı oraya taşıyın.
- **İkisini de kaybettiyseniz:** Fonları hiç kimse geri getiremez.

<br/>

## Uygulamaya geçirin

1. [cüzdan listesinden](/using-zcash/wallets) self-custody olan ve Ironwood desteği sunan bir cüzdan seçin.
2. Kurtarma ifadesini ve doğum yüksekliğini elle not edin, kopyalarını ayrı yerlerde saklayın.
3. Önce küçük bir miktar gönderin, ardından ZEC varlıklarınızın geri kalanını borsadan korumalı adresinize taşıyın.

<br/>

## Kaynaklar

- [NPR: Kripto Gizemi: Quadriga'nın Cüzdanları Boş, 137 Milyon Doların Akıbeti Belirsiz (Mart 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: QuadrigaCX kurucusunun ölümü ve kayıp fonlar (Şubat 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## İlgili sayfalar

- [Korumalı Zcash, Basitçe Açıklanıyor](/start-here/shielded-zcash-explained-simply)
- [Cüzdanlar](/using-zcash/wallets)
- [Anımsatıcı Kurtarma İfadeleri](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Fonları Geri Kurtarma](/using-zcash/recovering-funds)
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)
- [Korumalı soğuk imzalama](/zcash-tech/shielded-cold-signing)
