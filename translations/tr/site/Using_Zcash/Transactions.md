<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# İşlemler

ZEC, ödemelerde kullanılan ve arkadaşlarınıza para göndermek, alışveriş yapmak veya bağışta bulunmak gibi çeşitli işlemler için uygun, güçlü gizlilik özellikleri sunan, yaygın olarak kullanılan bir dijital varlıktır. Gizliliği ve güvenliği en üst düzeye çıkarmak için Zcash içindeki farklı işlem türlerinin nasıl çalıştığını anlamanız önemlidir.

## Kısaca

- Zcash iki tür işlemi destekler: Ayrıntıları gizli tutan **korumalı (shielded)** işlemler ve bunları herkese açık şekilde kaydeden **şeffaf (transparent)** işlemler.
- Korumalı adresler `u` veya `z` ile başlar. Şeffaf adresler `t` ile başlar ve Bitcoin adresine çok benzer şekilde çalışır.
- Her ödemede seçim sizin. Gizlilik, Zcash'ın size sunduğu bir seçenektir; sizin yerinize başkasının belirlediği bir ayar değildir.
- Borsadan para çekmek, insanların gizliliğini en sık kaybettiği noktadır. Borsa yalnızca şeffaf para çekme işlemlerini destekliyorsa, fonlar elinize geçtikten sonra onları kendiniz korumalı hale getirin.
- Ücretler [ZIP 317](https://zips.z.cash/zip-0317) uyarınca belirlenir ve işlemin büyüklüğüne göre artar. Eski sabit ücreti kullanmaya devam eden cüzdanların işlemleri gecikebilir.
- Çoğu Zcash işleminin sona erme blok yüksekliği [ZIP 203](https://zips.z.cash/zip-0203)'ün altındadır. Bir işlem madenciliği yapılmadan önce sona ererse, sona erme yüksekliğinden sonra onaylanamaz ve yeniden gönderilmesi gerekebilir.

## 4 Ödeme Türü

Her Zcash payment dört türden birine girer. Zinciri izleyen herkesin görebilecekleri, gönderdiğiniz türe bağlıdır.

| Tür | Rota | Zincir üstünde görünenler |
| --- | --- | --- |
| Korumalı | Korumalıdan korumalıya | Gönderen, alıcı veya tutarla ilgili hiçbir şey |
| Korumalı hale getirme | Şeffaftan korumalıya | Gönderen ve tutar |
| Korumalı durumdan çıkarma | Korumalıdan şeffafa | Alıcı ve tutar |
| Şeffaf | Şeffaftan şeffafa | Gönderen, alıcı ve tutar |

Fonlar şeffaf ve korumalı taraflar arasında hareket ettiğinde tutar görünür; çünkü ağın, korumalı havuza giren veya havuzdan çıkan değeri hesaba katması gerekir. Memo'lar yalnızca korumalı bir adrese ulaşan ödemelerde bulunur ve şifrelenir.

## Korumalı İşlemler

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Korumalı bir işlem, ZEC'ı korumalı adresler arasında taşır. Korumalı adresler `u` (birleşik) veya `z` (Sapling) ile başlar. Korumalı işlemler gönderdiğinizde, siz ve işlem yaptığınız kişiler, varsayılan olarak herkese açık ödeme ağlarında mümkün olmayan bir gizlilik düzeyini koruyabilirsiniz.

Korumalı işlem göndermenin en kolay yolu, kullanmayı planladığınız korumalı havuzları destekleyen bir cüzdan kullanmaktır. Gizlilik için bir cüzdana güvenmeden önce, korumalı gönderimi, korumalı alımı ve kullanmayı planladığınız havuzu destekleyip desteklemediğini kontrol edin. Bir borsadan ZEC çekerken, borsanın korumalı veya şeffaf para çekme işlemlerini destekleyip desteklemediğini kontrol edin. Yalnızca şeffaf para çekme işlemlerini destekliyorsa, fonlar elinize geçtikten sonra onları korumalı işlemleri destekleyen bir cüzdana aktarın.

Fon göndermek ve almak için korumalı işlemler kullanmak, gizliliği korumanın ve ödeme verilerinin açığa çıkma riskini azaltmanın en iyi yoludur.

## Şeffaf İşlemler

Şeffaf işlemler Bitcoin işlemlerine benzer şekilde çalışır. Şeffaf adresler ve şeffaf değerler de dahil olmak üzere işlem ayrıntıları blokzincirde herkese açık olarak görülebilir. Gizlilik önceliğiniz olduğunda şeffaf işlemlerden kaçınmalısınız.

Şeffaf adresler, özellikle bir borsa veya hizmet korumalı adresleri desteklemiyorsa, bazı durumlarda yine de kullanışlıdır. ZEC'ı şeffaf bir adrese alırsanız, daha sonra ödeme yapmadan önce fonları korumalı hale getirmeyi düşünebilirsiniz.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Basit Bir Benzetme

Şeffaf bir işlem, bir kartpostala benzer. Postacı kartı teslim eder; ancak yolda karta dokunan herkes mesajı okuyabilir, kimin gönderdiğini ve kimin alacağını görebilir.

Korumalı bir işlem ise kapalı bir zarfa benzer. Posta hizmeti, sistemden gerçek posta ücreti ödenmiş gerçek bir mektubun geçtiğini yine doğrular ve hiç kimse mektubu taklit edemez ya da aynı mektubu iki kez gönderemez. Zarfın içindekiler gönderenle alıcı arasında kalır.

Önemli olan, Zcash'ın hangi türü göndereceğinize her ödeme için sizin karar vermenizi sağlamasıdır.

## Korumalı Ödeme Gönderme

Ekranlar cüzdana göre değişse de adımlar aynıdır:

1. **Cüzdanınızın eşitlendiğini** ve güncel olduğunu kontrol edin.
2. **Alıcının adresini yapıştırın veya tarayın.** Birleşik veya korumalı adres, ödemeyi gizli tutar. Şeffaf bir adres ise korumalı durumdan çıkarma ödemesi yapar.
3. **Tutarı girin** ve isterseniz şifrelenmiş bir memo ekleyin.
4. **Ücreti inceleyin.** Cüzdan ücreti sizin için belirler.
5. **Gönderin** ve işlem onaylanana kadar durumunu takip edin.

İlk ödemenizde küçük bir tutar gönderin ve daha fazlasını göndermeden önce ulaştığını doğrulayın.

## Zcash Ücretleri

Ağ ücretini cüzdanınızın hesaplamasını sağlayın ve göndermeden önce ücreti inceleyin. Ücretler ZEC cinsinden ödenir: **1 ZEC = 100.000.000 zatoshi**. ABD doları cinsinden ücret, ZEC döviz kuruna da bağlıdır.

### İki ödemenin ücretleri neden farklı olabilir?

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation), geleneksel ücreti gönderilen tutarın yüzdesi olarak değil, **mantıksal eylemlere** göre hesaplar:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Mantıksal eylemler, işlemin bileşenlerini ölçer. Örneğin, yalnızca Orchard kullanan bir işlem, Orchard eylemlerinin sayısına göre ücretlendirilir; yalnızca Sapling kullanan bir işlemde ise harcama ve çıktı sayılarından büyük olanı esas alınır. Farklı havuzların katkıları toplanır. Şeffaf bileşenler boyuta göre hesaplanır. ZIP 317 bölümünde, Ironwood ve eski Sprout dahil olmak üzere formülün tamamına bakabilirsiniz.

Bu nedenle, alınan çok sayıda küçük note'u harcamak veya birden fazla havuz kullanmak, aynı değerdeki daha basit bir ödemeye göre daha maliyetli olabilir. Alıcı sayısı tek başına ücreti hesaplamak için yeterli değildir: Para üstü ve dolgu da önemlidir.

Bu örneklerde mantıksal eylem sayısı önceden hesaplanmıştır:

| Mantıksal eylem | Eylem başına 5.000 zatoshi üzerinden | Eylem başına 1.000 zatoshi üzerinden |
| --- | --- | --- |
| 2 | 10.000 zatoshi / 0,0001 ZEC | 2.000 zatoshi / 0,00002 ZEC |
| 3 | 15.000 zatoshi / 0,00015 ZEC | 3.000 zatoshi / 0,00003 ZEC |
| 10 | 50.000 zatoshi / 0,0005 ZEC | 10.000 zatoshi / 0,0001 ZEC |

### Hangi marjinal ücret geçerli?

**11 Kasım 2026 itibarıyla kontrol edilmiştir:** ZIP 317, revizyon 2'yi ve öneri olarak [ZIP 2009](https://zips.z.cash/zip-2009)'u listeliyor. Revizyon 2'den önce marjinal ücret 5.000 zatoshi'dir. Revizyon 2, 1.000 zatoshi ücret öngörür; böylece asgari ücret 10.000 yerine 2.000 zatoshi olur.

Öneride Mainnet için **3.590.000** blok yüksekliği (19 Kasım 2026 civarında bekleniyor) ve Testnet için **4.465.026** blok yüksekliği belirtiliyor. Takvim tahmini, etkinleştirme koşulu değildir. Cüzdanlar açısından önemli olan, işlemin madenciliğinin yapılmasının beklendiği bloktur; düğümler bir sonraki bloğun yüksekliğini kullanır. Dağıtım süreci ilerledikçe bağlantılı teknik özellikleri ve cüzdanınızın sürüm yönergelerini yeniden kontrol edin.

Bir öneride veya yazılım sürümünde belirtiliyor diye düşük ücreti elle zorla kullanmayın. ZIP 2009, cüzdanlar ücreti benimsemeden önce düğümlerin yeni aktarım politikasını yayımlamasını gerektirir; eski parametreleri kullanan düğümler düşük ücretli işlemi aktarmayı reddedebilir. Testnet ve Mainnet için etkinleştirme blok yükseklikleri de farklıdır.

### Tahmin yanlış görünüyorsa

Cüzdanınızın güncel ve eşitlenmiş olduğunu kontrol edin. Cüzdanın ağ ücretini, gönderim hizmetinin para çekme ücretinden ayrı olarak karşılaştırın: Hizmetin verdiği ücret teklifi, ZIP 317 formülü değildir. Bekleyen bir ödeme için yeniden göndermeden önce aşağıdaki [sorun giderme adımlarını](#troubleshooting-stuck-transactions) uygulayın.

ZIP 317 bir cüzdan ve düğüm politikasıdır; bu ücretin aynen ödenmesini zorunlu kılan bir konsensüs kuralı değildir. Geleneksel ücreti ödemek, aktarım uyumluluğunu artırır; ancak işlemin ne zaman onaylanacağını garanti etmez.

## Takılı Kalan İşlemlerde Sorun Giderme

Zcash işlemi, cüzdanınızda görünmesiyle kesinleşmiş olmaz. Olağan kullanım için, bir bloğa dahil edilerek madenciliği yapıldıktan ve durumunuz için yeterli sayıda onay aldıktan sonra kesinleşir. Borsalar ve hizmetler, cüzdanın varsayılan olarak gösterdiğinden daha fazla onay isteyebilir.

Sona erme, sabit bir geri sayım değil, bir **blok yüksekliğidir**. Sıfırdan farklı sona erme yüksekliğine sahip olağan bir ödeme için bu yükseklik, ödemenin madenciliğinin yapılabileceği son bloktur. Örneğin, 3539 yüksekliğinde sona eren bir ödeme 3539 numaralı bloğa dahil edilebilir; 3540 numaralı blok için artık çok geçtir. Sona erme yüksekliğinin 0 olması, olağan bir ödeme için sona erme olmadığı anlamına gelir. [ZIP 203](https://zips.z.cash/zip-0203)'e bakın.

Varsayılan değerler herkes için geçerli son tarihler değildir. ZIP 203, Blossom'ten sonraki 40 bloğu belirtiyordu; hedeflenen 75 saniyelik blok aralığında bu yaklaşık 50 dakikadır. NU7 6 Kasım 2026'da etkinleştirildiğinden (3.543.405 numaralı blok), hedeflenen blok aralığı 25 saniyedir ve ZIP 218, yaklaşık 50 dakika olan 120 blokluk varsayılan bir değer önerir ([ZIP 218](https://zips.z.cash/zip-0218)). Cüzdan ayarları ve uygulamaları farklılık gösterebilir; gerçek blok aralıkları da değişkendir. Yeniden gönderme zamanını tahmin etmek yerine ilgili işlemin sona erme yüksekliğini kontrol edin.

Sona erme, zaten madenciliği yapılmış bir ödemeyi geri almaz veya bir iade işlemi oluşturmaz. Özgün işlem madenciliği yapılmadan sona erdiyse, zincir üstünde hiçbir zaman sonuçlanmamıştır. İlgili fonları yeniden harcanabilir olarak gösterebilmesi için cüzdanınızın eşitlenmesi gerekebilir.

Yeniden göndermeden önce şu karar ağacını kullanın:

1. **Cüzdanınız bir işlem kimliği gösteriyor mu?**
   - Hayırsa, cüzdan işlemi henüz oluşturmamış veya yayımlamamış olabilir. Eşitleme durumunu, internet bağlantısını, cüzdan sürümünü ve cüzdanın hata mesajlarını kontrol edin.
   - Evetse, işlem kimliğini kopyalayın ve devam edin.
2. **İşlem bir blokta onaylandı mı?**
   - Evetse, cüzdanınızın, borsanızın, satıcının veya hizmetin istediği sayıda onayı bekleyin.
   - Hayırsa, devam edin.
3. **Madenciliği yapılmamış işlemin sıfırdan farklı sona erme yüksekliği geçti mi?**
   - Hayırsa, aynı ödemeyi henüz elle yeniden göndermeyin. Özgün işlem yine de onaylanabilir.
   - Evetse, cüzdanın eşitlenmesini bekleyin ve özgün işlemin bu yükseklikte veya daha önce madenciliğinin yapılmadığını doğrulayın. Ardından gerekirse yeni bir işlem oluşturmak için cüzdanın yönergelerini izleyin.
4. **İşlem bir sunucuda veya blok gezgininde görünüp diğerinde görünmüyor mu?**
   - Bunu, işlemin başarısız olduğunun kanıtı olarak değil, ağdaki görünürlük sorunu olarak değerlendirin. Farklı düğümlerin bellek havuzu görünümleri farklı olabilir.
   - Bekleyin, cüzdanınızı yeniden eşitleyin veya cüzdanınız destekliyorsa güvenilir başka bir sunucuya geçin.
5. **İşlem, onaylanmış göründükten sonra kayboldu mu?**
   - Zincirin kısa süreli yeniden düzenlenmesi, işlemi geçici olarak en iyi zincirden çıkarabilir.
   - Daha fazla blok bekleyin. İşlem yeniden görünürse onayları beklemeye devam edin. Yeniden görünmez ve daha sonra sona ererse yeni bir işlem oluşturun.
6. **Cüzdanınız yeniden göndermenizi istiyor mu?**
   - Önceki işlemin süresinin dolduğunu, başarısız olduğunu veya artık geçerli olmadığını kontrol ettikten sonra yalnızca cüzdanın güncel yönergelerini izleyin.
   - Emin değilseniz yeniden göndermeden önce destek ekibine danışın.

## Bekleyen, Süresi Dolmuş, Düşürülmüş ve Yeniden Düzenlenmiş İşlemler

- **Bekliyor**, işlemin oluşturulduğu veya yayımlandığı ancak henüz bir bloğa dahil edilerek madenciliğinin yapılmadığı anlamına gelir.
- **Süresi dolmuş**, işlemin sona erme yüksekliğinin geçildiği anlamına gelir. ZIP 203 uyarınca, sona erme yüksekliği belirlenmiş bir işlemin bu yükseklikten sonra madenciliği yapılamaz.
- **Düşürülmüş**, bir veya daha fazla düğümün işlemi artık bellek havuzunda tutmadığı anlamına gelir. Bunun nedeni sona erme, düşük ücretler, bellek havuzu politikası, yeniden başlatma davranışı veya aktarım farklılıkları olabilir.
- **Yeniden düzenlenmiş**, işlemi daha önce içeren bir bloğun artık en iyi zincirin parçası olmadığı anlamına gelir. İşlemin madenciliği daha sonra yeniden yapılabilir veya hâlâ geçerliyse yeniden beklemeye alınabilir.

## Ne Zaman Yeniden Göndermemelisiniz?

Bir işlem bekliyor, yavaş ilerliyor veya bir blok gezgininde görünmüyor diye hemen yeniden göndermeyin. Çok erken yeniden göndermek kafa karışıklığına yol açabilir ve cüzdanın yeni ödemeyi oluşturma şekline bağlı olarak iki kez ödeme yapma riski doğurabilir.

Şu durumlarda önce bekleyin veya destek alın:

- İşlemin bir işlem kimliği vardır ve süresi dolmamıştır.
- Bir sunucu işlemi gösterirken diğeri göstermiyordur.
- İşlemin madenciliği yakın zamanda yapılmış, ancak olası bir yeniden düzenleme sonrasında onaylarını kaybetmiştir.
- Alıcı hizmet, onayları saymayı henüz tamamlamamıştır.
- Cüzdanınız hâlâ eşitleniyordur.

Yalnızca cüzdan işlemi açıkça süresi dolmuş veya başarısız olarak işaretledikten ya da destek ekibi özgün işlemin onaylanamayacağını doğruladıktan sonra yeniden göndermek genellikle daha güvenlidir.

## Gizliliği Koruyan Kontroller

Gerekenden fazla bilgi açığa çıkarmadan işlemin temel durumunu kontrol edebilirsiniz:

- Cüzdanınızın tamamen eşitlenip eşitlenmediğini kontrol edin.
- Cüzdan uygulamasının güncel olup olmadığını kontrol edin.
- İşlemin bir işlem kimliği olup olmadığını kontrol edin.
- İşlemin onaylanmış, beklemede, süresi dolmuş veya başarısız durumda olup olmadığını kontrol edin.
- Cüzdanınız gösteriyorsa mevcut blok yüksekliğini kontrol edin ve işlemdeki sona erme yüksekliğiyle karşılaştırın.
- Şeffaf işlemler için bir blok gezgini, herkese açık işlemi, adresleri, değerleri ve onayları gösterebilir.
- Korumalı işlemler için bir blok gezgini, işlemin var olduğunu gösterebilir; ancak korumalı göndereni, alıcıyı, tutarı veya memo ayrıntılarını gösteremez.

## Herkese Açık Olarak Paylaşmamanız Gerekenler

Bunları herkese açık sohbetlerde, sosyal medyada veya sorun takip sistemlerinde asla paylaşmayın:

- Kurtarma ifadesi
- Harcama anahtarı, özel anahtar veya cüzdan yedeği
- Full Viewing Key
- Bakiyeleri, tam adresleri, memo'ları, QR kodlarını veya borsa hesabı ayrıntılarını gösteren ekran görüntüleri
- Kişisel kimlik belgeleri veya hesap kurtarma kayıtları

İşlem kimliği zincirde herkese açık olsa da destek talebinizi yine de kimliğinizle ilişkilendirebilir. Gizlilik sizin için önemliyse, bu bilgiyi yalnızca güvendiğiniz bir destek kanalıyla paylaşın.

## Destek Ekiplerinin İhtiyaç Duyduğu Bilgiler

Cüzdan, borsa veya hizmet desteğinden yardım isterken yalnızca gerekli olan asgari bilgileri paylaşın:

- Cüzdanın veya hizmetin adı
- Uygulama sürümü ve işletim sistemi
- İşlemin korumalı, şeffaf veya korumalı ve şeffaf adresler arasında olup olmadığı
- Paylaşmak sizin için uygunsa işlem kimliği
- Yaklaşık gönderim zamanı
- Cüzdanın tamamen eşitlenmiş olup olmadığı
- Cüzdanda gösterilen mevcut durum
- Özel veriler çıkarılmış hâliyle tam hata mesajı
- Bakiyeler, adresler, memo'lar ve hesap ayrıntıları gizlenmiş ekran görüntüsü

Destek ekiplerinin kurtarma ifadenize, harcama anahtarınıza, özel anahtarınıza veya tam görüntüleme anahtarınıza ihtiyacı yoktur.

## Sık Yapılan Hatalar

- **ZEC listeleyen her cüzdanın bunu gizli şekilde gönderebileceğini varsaymak.** Çok sayıda çoklu coin cüzdanı, Zcash'ın yalnızca şeffaf tarafını destekler. Gizlilik için bir cüzdana güvenmeden önce desteklediği havuzları kontrol edin. [Cüzdanlar](https://zechub.wiki/using-zcash/wallets) sayfasında her seçenek için bu bilgiler listelenir.
- **Şeffaf bir adrese para çekip fonları orada bırakmak.** Para çekme işleminin kendisi herkese açıktır ve bu adresten sonraki her hareket de herkese açık kalır. Fonlar elinize geçtikten sonra onları korumalı hale getirin.
- **Gizliliği bir kez açıp bırakabileceğiniz bir özellik olarak görmek.** Her işlem ayrı bir seçimdir. Bugün korumalı işlem göndermeniz, geçen hafta yaptığınız şeffaf ödemeyi geri almaz.
- **Her şey için aynı şeffaf adresi kullanmak.** Şeffaf işlemler kalıcı olarak görülebildiğinden, tekrar kullanılan tek bir adres zamanla birbiriyle ilişkilendirilmesi gerekmeyen ödemeleri birbirine bağlar.
- **Güncel olmayan varsayılan ücretle gönderim yapmak.** ZIP 317'ı benimsememiş cüzdanlar hâlâ eski sabit ücreti kullanabilir; bu da bir işlemin onaylanmadan beklemesine neden olabilir.
- **Süre dolmadan yeniden göndermek.** Bekleyen bir işlem, süresi dolana kadar onaylanabilir. Başka bir ödeme oluşturmadan önce sona erme durumunu kontrol edin.

## Not

ZEC'ı kullanmanın en güvenli yolunun, gönderen, alıcı, cüzdan ve hizmetin tümü destekliyorsa her zaman korumalı işlemler kullanmak olduğunu lütfen unutmayın. Bazı cüzdanlar ve borsalar [birleşik adresleri](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.) destekler; bu adresler birden fazla Zcash alıcı türünü tek bir adreste birleştirebilir.

## Kaynaklar

- [ZIP 203: İşlem Sona Erme](https://zips.z.cash/zip-0203)
- [ZIP 317: Orantılı Transfer Ücreti Mekanizması](https://zips.z.cash/zip-0317)
- [Zcash ZIP'leri](https://zips.z.cash/)

## İlgili Sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların korumalı gönderimi desteklediği ve hangilerinin yalnızca şeffaf olduğu
- [Ödeme açıklamaları](/zcash-tech/payment-disclosures) - gönderenin tek bir korumalı ödemenin seçili ayrıntılarını nasıl kanıtlayabileceği
- [Korumalı Havuzlar](/using-zcash/shielded-pools) - korumalı fonlarınızın bulunduğu Sapling ve Orchard havuzları
- [Memo'lar](/using-zcash/memos) - korumalı bir işlemle birlikte gönderilebilen şifrelenmiş mesajlar
- [Şeffaf Borsa Adresleri](/using-zcash/transparent-exchange-addresses) - TEX adresleri ve borsaların bunları kullanma nedenleri
- [Gözetimli Borsalar](/using-zcash/custodial-exchanges) - hangi borsaların korumalı para çekme işlemlerini desteklediği

## ZEC - ZAT Dönüştürücü
