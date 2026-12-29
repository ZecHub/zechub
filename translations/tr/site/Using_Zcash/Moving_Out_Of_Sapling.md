<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Sapling’dan ZEC’ı Taşıma

> Bir öneri, 12 Ocak 2027’den itibaren tüm Sapling harcamalarını duraklatmayı öngörüyor. Henüz karar verilmedi. Sapling ZEC tutuyorsanız, o tarihten önce Ironwood’a taşıyın.

## Kısaca

- **Önerilen nedir:** 12 Ocak 2027’den kuantum kurtarma yöntemi kullanıma açılana kadar her Sapling işleminin geçici olarak duraklatılması.
- **Karar verildi mi?** Hayır. İki danışma oylaması 5 Ocak 2027’de sona eriyor ve madencilerin değişikliği benimsemesi gerekiyor.
- **Ne yapmalısınız:** cüzdanınızı güncelleyin ve Sapling ZEC’ı Ironwood’a taşıyın. ZODL, Zkool, Cake Wallet, Vizor ve Nozy bunu yapabilir.
- **Beklememesi gerekenler:** zcashd’dan dışa aktarılmış anahtarları olanlar veya hâlâ ellerinde bulunan bir kurtarma ifadesinden türetilmemiş anahtarları olanlar.
- **Neyi açığa çıkarır:** Sapling’dan çıkan miktar herkese açıktır. Ironwood içinde nereye gittiği ise açık değildir.

_Son kontrol: 28 Aralık 2026._

## Sapling ZEC tutuyor musunuz?

Sapling daha eski bir korumalı havuzdur. [NU8](/zcash-tech/nu8) 17 Aralık 2026’da etkinleştirildiğinden beri bu havuza yeni ZEC giremez, ancak içerideki ZEC hâlâ harcanabilir.

Aşağıdakilerden herhangi biri sizin için geçerliyse kontrol edin:

- ZEC, `zs` ile başlayan bir adreste aldınız
- Cüzdanınızda Sapling bakiyesi veya Sapling fonları taşımanızı isteyen bir başlık görünüyor
- Eski bir cüzdanınız, bir `wallet.dat` dosyanız veya yıllardır açmadığınız bir kurtarma ifadeniz var

Birleşik Adres (`u1...`) bir Sapling alıcısı da içerebilir; bu nedenle böyle bir adres kullanmanız, bu durumu dışlamaz. Emin olmak için cüzdanı güncel bir uygulamada açıp eşitlenmesini bekleyin.

ZEC içindeki Ironwood, Orchard veya şeffaf bir adres bu teklifin parçası değildir.

## Öneri nedir?

22 Aralık 2026’da on Zcash kuruluşu [](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414), 12 Ocak 2027’den itibaren Sapling çekimlerini duraklatmayı önerdi. Sapling, Orchard ve Ironwood’dan farklı türde bir eliptik eğri kullanıyor ve bu tür eğrilere yönelik bilinen en iyi saldırılar Kasım ayından beri hızla gelişti. Zcash Foundation, etkin bir saldırıdan haberdar olmadığını ve bilinen saldırıların bugün uygulanmasının pratik olmadığını söylüyor; dolayısıyla duraklatma bir önlem niteliğinde. Kuantuma dayanıklı bir kurtarma yöntemi kullanıma açıldığında Sapling yeniden harcamaya açılacak.

| Soru | Yanıt |
| --- | --- |
| Kesinleşti mi? | Hayır. Zcash Topluluk Danışma Paneli ve coin sahibi oylamaları [](https://zfnd.org/the-sapling-pause-poll) niteliğindedir ve 5 Ocak 2027’de sona erer. Madencilerin de değişikliği benimsemesi gerekir. |
| Tarihi kaçırırsam ne olur? | Duraklatma yürürlüğe girerse, havuz yeniden açılana kadar Sapling ZEC harcayamazsınız. Yeniden açılış tarihi belirlenmedi. |
| Kurtarma beni kapsayacak mı? | Kurtarma ifadesi olan standart yazılım cüzdanlarındaki fonların kurtarılabilmesi bekleniyor. Örneğin `z_exportkey` kullanılarak zcashd’dan dışa aktarılan bazı anahtarlar kurtarılamayabilir. |

## Bugün bunu yapabilen cüzdanlar

| Cüzdan | Ironwood’a Sapling | Nasıl |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 veya sonrası (iPhone ve Android) | Evet, tek transferde | Eşitlenmesini bekleyin, ardından Ana ekranındaki teklifi izleyin. Yalnızca yazılım cüzdanları. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 veya sonrası | Evet, daha küçük miktarlarda | Note Migration’ı açın. Kaynak olarak Sapling’ı, hedef olarak Ironwood’ı seçin. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 veya sonrası | Otomatik | Uygulamayı güncel ve eşitlenmiş tutun. Basmanız gereken bir düğme yok. |
| [Vizor](https://vizor.cash/) 0.0.73 veya sonrası | Evet, tek adımda | Ana ekrandaki başlığı izleyin. Keystone veya Ledger hesapları için uygun değildir. |
| [Nozy](https://www.nozywallet.com/) masaüstü beta.13 | Evet, her seferinde bir note | Sapling sekmesini açın, Shield Sapling düğmesine basın ve havuz boşalana kadar tekrarlayın. Bir Zebra düğümü gerekir; bu nedenle ileri düzey kullanıcılara uygundur. |
| Zingo | Henüz değil | Zingo PC 3.1.2 ve Zingo mobil 3.1.1 yalnızca Orchard fonlarını taşır. |
| YWallet | Hayır | Artık Zcash desteklemiyor. Kurtarma ifadenizi bunun yerine Zkool’ta geri yükleyin. |

Edge, Unstoppable ve Noir için Sapling desteği doğrulanmadı. Bu cüzdanlara güvenmeden önce ekiplerine sorun.

## Adım adım taşıma

1. **Önce yedek alın.** Kurtarma ifadenizi yazdığınızdan emin olun.
2. **Cüzdanınızı güncelleyin**: Resmî sitesinden veya uygulama mağazasından indirin. NU8 öncesindeki sürümler gönderim yapamaz.
3. **Tamamen eşitlenmesini bekleyin.** Eski bir cüzdanın eşitlenmesi zaman alabilir. Bakiye olması gerekenden düşük görünüyorsa [](/using-zcash/wallet-birthday-height) değerini kontrol edin.
4. **Yukarıdaki tabloyu kullanarak taşımayı başlatın.** Onaylamadan önce miktarı ve ücreti kontrol edin.
5. **Onaylanmasını bekleyin.** Ardından Sapling bakiyenizin sıfır veya sıfıra yakın olduğunu kontrol edin. Çok küçük miktarlar, değerleri ücretten düşükse geride kalabilir.
6. **Yeni bir adres paylaşın.** `zs` adresinizi artık vermeyin: yalnızca Sapling içinde bulunan ZEC oraya ödeme yapabilir.

11 Ocak’a kadar beklemeyin. Büyük veya eski bir cüzdan için birden fazla işlem gerekebilir.

## Gizliliğinizi koruyun

Sapling’dan yapılan her taşıma, miktarı herkese açık Zincir’de gösterir. Adresinizi veya Ironwood içindeki ZEC’in nereye gittiğini göstermez.

- **Tek transfer** en hızlı seçenektir, ancak toplam miktarı bir anda gösterir
- **Birkaç güne yayılan daha küçük miktarlar** daha az bilgi açığa çıkarır. Zkool taşımayı sizin için bölümlere ayırabilir
- **Şeffaf bir adrese göndermekten kaçının.** Hem miktar hem de yeni bakiyeniz herkese açık olur

Son tarih yaklaşıyorsa, zamanında taşımak kusursuz biçimde bölmekten daha önemlidir.

## Eski cüzdan dosyaları ve dışa aktarılmış anahtarlar

Bu durum size uyuyorsa önce buradan başlayın; kurtarma bu anahtarları kapsamayabilir.

- **zcashd `wallet.dat`, Zecwallet Lite veya tek bir Sapling anahtarı:** [Argos](https://argos.sovright.com/) 2.1.0 veya sonrasını kullanın. Dosyayı veya anahtarı tarar ve bulduklarını seçtiğiniz bir adrese gönderir. Güncel bir cüzdandan yeni bir Birleşik Adres kullanın
- **Eski bir cüzdana ait kurtarma ifadesi:** Zkool’ta geri yükleyin, ardından Note Migration’ı kullanın

Tüm adımları [](/using-zcash/recovering-funds) sayfasında izleyin.

## Güvende kalın

Son tarihler dolandırıcıları cezbeder.

- Taşıma kendi cüzdanınızda yapılır. Size yardım etmek için kimsenin kurtarma ifadenize ihtiyacı yoktur
- Kurtarma ifadenizi veya anahtarınızı asla bir web sitesine yazmayın ve sizin için taşıma yapmayı teklif eden birine asla ZEC göndermeyin
- Cüzdanları yalnızca resmî sayfalarından indirin

## Kaynaklar

- [12 Ocak’ta Sapling çekimlerini devre dışı bırakma önerisi (Zcash Topluluk Forumu)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Sapling duraklatma oylaması (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Sapling Zincir Değer Havuzu’na Yeni Değer Eklenmesini Devre Dışı Bırakma](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0, Android için: değişiklik günlüğü](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL, iPhone için: App Store sürüm geçmişi](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool değişiklik günlüğü](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwood taşıma](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Sapling taşıma](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: Sapling’dan Ironwood kaynak kodu](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1 sürüm notları](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Shield’ı Kullanabilir miyim: kaynaklarıyla birlikte cüzdan başına note’lar](https://canishield.app/sapling), bu sayfanın yazarı tarafından tutuluyor

## İlgili sayfalar

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Korumalı Havuzlar](/using-zcash/shielded-pools)
- [Fonları Kurtarma](/using-zcash/recovering-funds)
- [Cüzdanlar](/using-zcash/wallets)
