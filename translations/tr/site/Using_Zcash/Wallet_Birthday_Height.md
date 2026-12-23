<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Cüzdan Doğum Yüksekliği

> Cüzdanınız bakiyesini yeniden oluştururken taramaya başladığı blok. Kurtarma ifadenizin yanına not edin.

Öğrenecekleriniz: doğum yüksekliğinin ne olduğu, korumalı cüzdanların neden buna ihtiyaç duyduğu, çok geç ya da çok erken olursa neyin yanlış gidebileceği ve ZODL, Zkool, zingo-cli ve Zallet içinde bunu nasıl bulabileceğiniz, tahmin edebileceğiniz veya düzeltebileceğiniz.

Bir cüzdanın doğum yüksekliği bir blok numarasıdır: cüzdanın kendi işlemlerini aradığı Zincir üzerindeki başlangıç noktası. [ZIP 326](https://zips.z.cash/zip-0326) bunu, cüzdanın bildiği ve hesabın para almış olabileceği ilk bloğa ilişkin alt sınır olarak tanımlar. Bir cüzdan oluşturduğunuzda uygulama doğum yüksekliğini sizin için kaydeder. Bir cüzdanı kurtarma ifadesiyle veya görüntüleme anahtarıyla geri yüklediğinizde, ifadede yer almadığı için genellikle bunu yeniden girmeniz gerekir.

Bu neden önemli? Doğum yüksekliği çok geç olursa, fonlar Zincir üzerinde güvende olmasına rağmen geri yüklenen cüzdanın bakiyesi olması gerekenden düşük ya da sıfır görünür. Çok erken olursa, dakikalar sürebilecek geri yükleme saatler alabilir. İfadenizi yedeklerken bu numarayı not etmek birkaç saniye sürer ve her iki sorunu da önler.

## Kısaca

- Doğum yüksekliği, cüzdanınızın taramaya başladığı bloktur. Cüzdanınızın ilk işleminin gerçekleştiği blokla aynı veya daha düşük olmalıdır.
- Çok geç: Bu tarihten önce alınan ödemeler bulunamaz ve bakiye yanlış görünür. Fonlar hâlâ oradadır; daha erken bir yükseklikle geri yükleyin veya yeniden tarayın.
- Çok erken: Hiçbir şey atlanmaz, yalnızca ilk eşzamanlama daha uzun sürer.
- Kurtarma ifadeniz bu bilgiyi içermez. ZODL bunu kurtarma ifadesi ekranında gösterir, Zkool buna “Doğum Yüksekliği” der, zingo-cli `--birthday` kullanır ve Zallet hesapları kurtarmak için bir `birthday_height` gerektirir.
- Bilmiyorsanız, daha önce olduğundan emin olduğunuz bir yükseklik seçin: ZODL’in aya dayalı tahmini, vikideki [Cüzdan Doğum Günü aracı](https://zechub.wiki/tools?tool=wallet-birthday) veya kullanmaya başlamanızdan önceki bir ağ yükseltmesinin yüksekliği.

## Görsel benzetme

Postanenin sizə gönderilmiş tüm mektupları bulmasını istediğinizi düşünün. Zarfların üzerinde isim yoktur, bu nedenle görevli kayıt defterindeki her zarfı anahtarınızla kontrol etmek zorundadır. “Taşındığım günden başla” derseniz arama hızlı ve eksiksiz olur. “Geçen aydan başla” derseniz daha eski mektuplar hiç kontrol edilmez. “Bina açıldığından başla” derseniz hiçbir şey atlanmaz, ancak arama çok daha uzun sürer.

## Korumalı cüzdanların neden başlangıç noktasına ihtiyacı var?

Korumalı ödemeler alıcı için Şifreleme ile korunur ve Zincir üzerinde hangi çıktıların kime ait olduğunu belirten hiçbir bilgi yoktur. Cüzdan, deneme amaçlı şifre çözme yaparak kendi fonlarını bulur: her korumalı çıktının şifresini görüntüleme anahtarlarıyla çözmeyi dener ve işe yarayanları saklar ([ZIP 307](https://zips.z.cash/zip-0307)). Hafif bir cüzdanın taradığı her blok için bu verileri hafif cüzdan sunucusundan indirmesi de gerekir; dolayısıyla tarama hem bant genişliği hem de zaman harcar.

Doğum yüksekliği, cüzdana güvenle nereden başlayabileceğini söyler. Zkool belgeleri, doğum yüksekliğinden önceki blokları atladığını açıklar; çünkü öncesinde kontrol edilmesi gereken milyonlarca işlem olabilir. Cüzdan ayrıca doğum yüksekliğinden hemen önceki bloktaki note taahhüt ağacının durumunu saklar; böylece daha sonra bulduğu note’ları harcayabilmek için ihtiyaç duyduğu Merkle yollarını oluşturabilir. Zcash cüzdan kitaplıklarında bu ağaç durumu doğum kaydının bir parçasıdır ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Kurtarma ifadesi doğum yüksekliğini içeremez. Bir [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) ifadesi yalnızca rastgele entropi ve sağlama toplamını kodlar; bu nedenle doğum yüksekliğinin ayrıca kaydedilmesi gerekir. ZODL, yedeğini 24 kelimeyle birlikte isteğe bağlı bir blok yüksekliği, yani cüzdan doğum yüksekliği olarak tanımlar ([ZODL desteği](https://support.zodl.com/article/12-backing-up-zodl)).

## Çok geç veya çok erken

| Girdiğiniz doğum yüksekliği | Ne olur | Ne yapmalı |
|---|---|---|
| İlk işlemle aynı veya biraz öncesi | Her şey bulunur ve eşzamanlama olabilecek en kısa sürede tamamlanır | Hiçbir şey |
| İlk işlemden çok önce | Her şey bulunur, ancak ilk eşzamanlama daha uzun sürer ve daha fazla veri kullanır | Hiçbir şey yapmayın veya bekleyin |
| İlk işlemden sonra | Doğum yüksekliğinden önce alınan fonlar bulunamaz; bu nedenle bakiye ve geçmiş yanlış olur | Daha erken bir yükseklikle geri yükleyin veya yeniden tarayın (aşağıya bakın) |

ZIP 326, cüzdanların geleneksel olarak ihtiyatlı biçimde daha erken bir doğum yüksekliği kullanmasının güvenli olduğunu belirtir. Zkool’in rehberi de bunu kullanıcı açısından aynı şekilde ifade eder: değerin kesin olması gerekmez, ancak gerçek doğum yüksekliğinden düşük olmalıdır.

Geç bir doğum yüksekliği nedeniyle görünmeyen fonlar kaybolmaz. Zincir üzerinde dururlar ve anahtarlarınızın denetimindedirler; cüzdan yalnızca bu bloklara hiç bakmamıştır.

Cüzdanlar hangi havuzların taranacağına karar verirken de doğum yüksekliğini kullanır. Hâlâ taslak olan ZIP 326, Ironwood yükseltmesinden (NU6.3, blok 3.428.143) sonra doğan hesaplardaki cüzdanların Orchard havuzunu hiç taramamasını söyler; çünkü bu yükseltmeden sonra oluşturulan bir hesap Orchard havuzunda fon alamaz.

## Doğum yüksekliğinizi bulma

- **ZODL.** Doğum yüksekliği, kurtarma ifadesi yedekleme ekranında gösterilir ([ZODL desteği](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Bu ekranı “...” menüsünden istediğiniz zaman açabilirsiniz: Daha Fazla > Gelişmiş Ayarlar > Zodl Kurtarma İfadesi ([ZODL desteği](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Her hesabın bir doğum yüksekliği vardır; bunu hesabın düzenleme sayfasında görebilir ve değiştirebilirsiniz ([Zkool belgeleri](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `birthday` komutu bunu yazdırır; `recovery_info` ise kurtarma ifadesini doğum yüksekliği ve hesap sayısıyla birlikte yazdırır ([zingo-cli komutları](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Yedekleme rehberi her hesap için kurtarma ifadesi parmak izini, ZIP 32 hesap indeksini, hesap adını ve doğum yüksekliğini kaydetmenizi ister ([Zallet kitap](https://zcash.github.io/zallet/guide/backup.html)).
- **Diğer cüzdanlar.** Yedekleme veya ayarlar ekranlarında “doğum”, “doğum yüksekliği” ya da blok yüksekliği ifadelerini arayın. Cüzdanınız bunlardan hiçbirini göstermiyorsa oluşturduğunuz tarihi not edin.
- **Wiki aracı.** [Cüzdan Doğum Günü aracı](https://zechub.wiki/tools?tool=wallet-birthday) girdiğiniz bir tarihten yüksekliği tahmin eder.

## Bilmiyorsanız

1. Cüzdanın ZEC almış olabileceği en erken tarihi bulun: borsadan ilk çekiminiz, eski bir ödeme veya uygulamayı yüklediğiniz gün.
2. Vikideki [Cüzdan Doğum Günü aracını](https://zechub.wiki/tools?tool=wallet-birthday) kullanın: yaklaşık tarihi girin, araç da bir blok yüksekliği verir.
3. ZODL içinde geri yükleme sırasında **Blok yüksekliğini tahmin et** seçeneğini kullanın ve cüzdanı kullanmaya başladığınız yıl ile ayı seçin ([ZODL desteği](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Aksi hâlde, o tarihten önce gerçekleşmiş bir ağ yükseltmesinin yüksekliğini kullanın. İlk işleminizden önceki herhangi bir blok uygundur ve aşağıdaki yükseklikleri kolayca bulabilirsiniz:

| Yükseltme | Blok yüksekliği | Tarih (UTC) |
|---|---|---|
| Sapling | 419.200 | 29 Ekim 2018 |
| Canopy | 1.046.400 | 18 Kasım 2020 |
| NU5 | 1.687.104 | 31 Mayıs 2022 |
| NU6 | 2.726.400 | 23 Kasım 2024 |
| NU6.1 | 3.146.400 | 24 Kasım 2025 |
| Ironwood (NU6.3) | 3.428.143 | 28 Temmuz 2026 |
| NU7 | 3.543.405 | 6 Kasım 2026 |

Yükseklikler her yükseltmenin ZIP belgesinden alınmıştır ve [Ağ Yükseltmeleri](../start-here/network-upgrades) sayfasında hepsi listelenir. Daha yakın bir tahmin için bilinen bir yükseklikten geriye doğru sayın: hedef aralık, Aralık 2019’daki Blossom tarihinden beri blok başına 75 saniyedir; bu da günde yaklaşık 1.152 blok eder ([ZIP 208](https://zips.z.cash/zip-0208)). NU7 tarihinden beri bu süre 25 saniyedir; bu da günde yaklaşık 3.456 blok eder ([ZIP 218](https://zips.z.cash/zip-0218)). Gerçek blok süreleri değişebilir; bu yüzden cömertçe daha eski bloklara doğru yuvarlayın.

5. Hiçbir fikriniz yoksa, Sapling etkinleştirme yüksekliği olan 419.200, kurtarma ifadesinden geri yüklenen herhangi bir cüzdanın korumalı fonları için yeterince erkendir. Seed’den türetilen korumalı anahtarlar ([ZIP 32](https://zips.z.cash/zip-0032)), Sprout için bir zamanlar belirlenen ancak hiçbir zaman kullanılmayan kurtarma ifadesi türetme yöntemi nedeniyle Sapling ile başlar. Ancak buradan tarama yapmak telefonda uzun sürer. zingo-cli ayrıca Zincir’in başlangıcından tarama yapmak için `--birthday 0` değerini kabul eder; README dosyası bunun yavaş olduğunu belirtir. Şeffaf adresler lansmandan beri vardır ve bir zcashd cüzdanı Sapling sürümünden de eski olabilir; Zallet kitabı, zcashd geçişinin doğum yüksekliğini nasıl belirlediğini açıklarken buna değinir.

## Çok geç olan doğum yüksekliğini düzeltme

- **ZODL.** Daha erken bir doğum yüksekliğiyle yeniden geri yükleyin. Kurtarma ifadenizin yedeğinin bulunduğundan emin olun, uygulamayı “...” menüsünden sıfırlayın (Daha Fazla > Gelişmiş Ayarlar > Zodl Sıfırla) ve ardından daha erken yüksekliği kullanarak geri yükleyin. ZODL’in mevcut bir Keystone hesabını yeniden tarama hakkındaki destek makalesi bu adımları kullanır ([ZODL desteği](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone ile ZODL.** Zaten ZEC tutan bir Keystone’i yeni bir ZODL kurulumuyla eşleştirirseniz, ZODL yalnızca eşleştirdiğiniz andan itibaren Keystone fonlarını gösterir. Aynı makaledeki geçici çözüm: sıfırlayın, Keystone’e para yatırmaya başladığınız tarihe yetecek kadar erken bir doğum yüksekliğiyle geri yükleyin, telefonu hemen uçak moduna alın, Keystone’i eşleştirin, ardından uçak modunu kapatıp eşzamanlamanın tamamlanmasını bekleyin.
- **Zkool.** Hesabın düzenleme sayfasından doğum yüksekliğini değiştirin. Zkool ardından hesabın eşzamanlama verilerini temizler ve yeni yükseklikten yeniden eşzamanlar; fonlarınız kaybolmaz ([Zkool belgeleri](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` Zincir verilerini temizler ve kayıtlı doğum yüksekliğinden yeniden eşzamanlar. Daha erken bir doğum yüksekliği kullanmak için, daha düşük bir `--birthday` ile yeni bir `--data-dir` içine geri yükleyin; çünkü zaten cüzdan içeren bir dizine geri yükleme başarısız olur ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Bir zcashd cüzdanını Zallet’e taşıma

Zallet bir zcashd cüzdanını taşırken, doğum yüksekliğini cüzdanın kendi işlemlerinden tahmin eder. Zallet kitabı, zebrad bu işlemleri içeren blokların ötesine eşzamanlanmadıysa taşıma işleminin hata vermeden cüzdanın geçmişinden daha geç bir doğum yüksekliği seçebileceği konusunda uyarır; örneğin en eski etkinlik Overwinter öncesindeyse. Taşıma işleminden önce zebrad Zincir’in son bloğuna kadar eşzamanlansın ([Zallet kitap](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). Taşımanın geri kalanını [taşıma rehberi](../guides/migration-guide-zcashd-to-zebrad-zallet) açıklar.

## Yedekle birlikte saklama

- Kurtarma ifadenizin yanına doğum yüksekliğini ve cüzdan uygulamasının adını yazın. ZODL, 24 kelimeyi ve blok yüksekliğini tek bir yedek olarak ele alır.
- Daha sonra hesap eklerseniz her biri için bir doğum yüksekliği not edin. Zallet hesap başına bir tane kaydeder, Zkool da hesap başına bir tane tutar.
- Doğum yüksekliği yalnızca bir blok numarasıdır. Cüzdanın ne zaman oluşturulduğuna dair ipucu vermenin dışında hiçbir şeyi harcayamaz veya açığa çıkaramaz; ancak geri yükleme için gereklidir, bu yüzden ifadeyle birlikte saklayın.

## Sık Yapılan Hatalar

- Eski bir cüzdanı doğum yüksekliği girmeden geri yüklemek. Örneğin Zkool, geri yükleme sırasında alanı boş bıraktığınızda geçerli yüksekliği kullanır (önce onaylamanızı ister); bu nedenle daha eski her şey atlanır.
- Bir tarihten doğum yüksekliği tahmin edip yanlış yöne yuvarlamak. Her zaman daha eski bir bloğa yuvarlayın, daha yeniye asla.
- Geri yükleme sonrası sıfır bakiye görmenin fonların kaybolduğu anlamına geldiğini varsaymak. Önce doğum yüksekliğini kontrol edin.
- Ne zaman başladığınızı yaklaşık olarak biliyorken telefonda blok 0’dan veya Sapling noktasından başlamak. İşe yarar, ancak eşzamanlama gerekenden çok daha uzun sürebilir.
- Kurtarma ifadesini yazıp doğum yüksekliğini yazmamak.

## Sözlük

| Terim | Sade dille anlamı |
|---|---|
| Birthday height | Cüzdanın taramaya başladığı blok; cüzdanın ilk işlemiyle aynı veya daha düşük olmalıdır |
| Block height | Genesis bloktan başlayarak sayılan Zincir üzerindeki bir bloğun numarası; genesis blok 0’dır |
| Trial decryption | Hangi çıktıların size ait olduğunu görmek için her korumalı çıktının şifresini anahtarlarınızla çözmeye çalışma |
| Rescan | Bir cüzdanın eşzamanlanmış verilerini temizleyip Zincir’i seçilen bir yükseklikten tekrar tarama |
| Note commitment tree | Korumalı note’ların Zincir üstündeki kaydı; bir cüzdanın harcama sırasında bir note’un var olduğunu kanıtlamak için bu ağacın durumuna ihtiyacı vardır |

## SSS

Doğum yüksekliği kurtarma ifademin parçası mı? Hayır. BIP 39 ifadesi yalnızca rastgele verileri ve sağlama toplamını kodlar. Doğum yüksekliğini ayrıca not edin.

Cüzdanımı geri yükledim ve bakiye sıfır. Fonlarım kayboldu mu? Şart değil. Girdiğiniz doğum yüksekliği aldığınız ödemelerden daha sonraysa cüzdan bu blokları hiç taramamıştır. Yukarıda açıklandığı şekilde daha erken bir yükseklikle geri yükleyin veya yeniden tarayın.

Yalnızca izleme amaçlı bir cüzdanın da doğum yüksekliğine ihtiyacı var mı? Evet. Zkool bir hesabı anahtardan geri yüklerken doğum yüksekliği ister ve zingo-cli, `--viewkey` ile birlikte `--birthday` gerektirir. Bkz. [Görüntüleme Anahtarları](../zcash-tech/viewing-keys).

Doğum yüksekliğim çok erken olursa sorun olur mu? Yalnızca zaman ve veri açısından. Hiçbir şey atlanmaz.

Birisi doğum yüksekliğimi bana karşı kullanabilir mi? Tek başına yalnızca bir blok numarasıdır. Fonlara veya işlemlere erişim sağlamaz; en fazla cüzdanı kullanmaya ne zaman başladığınız hakkında ipucu verir.

## Anlayıp anlamadığınızı sınayın

İlk kez Mart 2024’te kullandığınız bir cüzdanı geri yüklüyor ve doğum yüksekliği olarak NU6 yüksekliğini, 2.726.400’ü giriyorsunuz. Ne görürsünüz?

<details>
<summary>Yanıt</summary>

NU6 Kasım 2024’te, ilk ödemelerinizden sonra etkinleşti; bu nedenle 2.726.400 bloktan önce alınan her şey bakiye ve işlem geçmişinde görünmez. NU5 yüksekliği olan 1.687.104 (Mayıs 2022) güvenli bir seçim olurdu. Bu yükseklikle veya Mart 2024’ten önceki başka bir yükseklikle yeniden geri yükleyin.
</details>

### Kaynaklar

- [ZIP 326: NU6.3 Cüzdanlar Üzerindeki Sonuçlar](https://zips.z.cash/zip-0326), doğum yüksekliğinin tanımı ve Orchard ile Ironwood havuzlarının tarama kuralları (taslak)
- [ZIP 307: Ödeme Tespiti için Hafif İstemci Protokolü](https://zips.z.cash/zip-0307)
- [ZIP 32: Korumalı Hiyerarşik Deterministik Cüzdanlar](https://zips.z.cash/zip-0032)
- [BIP 39: Deterministik anahtar oluşturmak için anımsatıcı kod](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL desteği: Zodl kurtarma ifadenizi yedekleme](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL desteği: Zodl cüzdanınızı kurtarma](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL desteği: Mevcut bir Keystone cüzdanını yeniden tarama](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool belgeleri: Hesap Yöneticisi](https://hhanh00.github.io/zkool2/guide/accounts.html) ve [Bir Hesabı Düzenleme](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet kitap: Yedekleme](https://zcash.github.io/zallet/guide/backup.html) ve [Bir zcashd cüzdanını taşıma](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) zcash_client_backend içinde
- Etkinleştirme yükseklikleri: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Cüzdan Doğum Günü aracı](https://zechub.wiki/tools?tool=wallet-birthday), ZecHub vikisinde

### Ayrıca bakınız

[Zcash Cüzdan Eşzamanlama](../zcash-tech/zcash-wallet-syncing)

[Fonları Kurtarma](../using-zcash/recovering-funds)

[Anımsatıcı Kurtarma İfadeleri](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Görüntüleme Anahtarları](../zcash-tech/viewing-keys)

[Ağ Yükseltmeleri](../start-here/network-upgrades)

[Cüzdanlar](../using-zcash/wallets)

[Cüzdan Doğum Günü aracı](https://zechub.wiki/tools?tool=wallet-birthday)
