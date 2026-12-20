<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>


# İşlemler

ZEC, ödemeler için yaygın olarak kullanılan bir dijital varlıktır. Arkadaşlarınıza ödeme yapmak, alışveriş yapmak veya bağışta bulunmak gibi çeşitli işlemlere uygun olmasını sağlayan güçlü gizlilik özellikleri sunar. Gizliliği ve güvenliği en üst düzeye çıkarmak için Zcash içinde farklı işlem türlerinin nasıl çalıştığını anlamanız gerekir.

## Kısaca

- Zcash iki tür işlemi destekler: ayrıntıları gizli tutan **korumalı** ve bunları herkese açık biçimde kaydeden **şeffaf** işlemler.
- Korumalı adresler `u` veya `z` ile başlar. Şeffaf adresler `t` ile başlar ve Bitcoin adresine çok benzer şekilde çalışır.
- Her ödemede seçim sizindir. Gizlilik, Zcash’in size sunduğu bir seçenektir; başkasının sizin yerinize belirlediği bir ayar değildir.
- Borsadan para çekmek, insanların gizliliğini en sık kaybettiği noktadır. Borsa yalnızca şeffaf para çekme işlemlerini destekliyorsa, fonlar ulaştıktan sonra onları kendiniz korumalı havuza aktarın.
- Ücretler [ZIP 317](https://zips.z.cash/zip-0317) kurallarına uyar ve işlem boyutuyla artar. Eski sabit ücreti göndermeyi sürdüren cüzdanların işlemleri gecikebilir.
- Çoğu Zcash işleminin son kullanma blok yüksekliği [ZIP 203](https://zips.z.cash/zip-0203) değerinin altındadır. Bir işlem madencilikle bloğa eklenmeden önce sona ererse bu blok yüksekliğinden sonra onaylanamaz ve yeniden gönderilmesi gerekebilir.

## Dört Ödeme Türü

Her Zcash payment dört türden birine girer. Zinciri izleyen herkesin görebilecekleri, gönderdiğiniz türe bağlıdır.

| Tür | Yol | Zincir üstünde görünenler |
| --- | --- | --- |
| Korumalı | Korumalıdan korumalıya | Gönderen, alıcı veya tutar hakkında hiçbir şey |
| Korumalı havuza aktarma | Şeffaftan korumalıya | Gönderen ve tutar |
| Korumalı havuzdan çıkarma | Korumalıdan şeffafa | Alıcı ve tutar |
| Şeffaf | Şeffaftan şeffafa | Gönderen, alıcı ve tutar |

Fonlar şeffaf ve korumalı taraflar arasında hareket ettiğinde tutar görünür; çünkü ağın korumalı havuza giren veya havuzdan çıkan değeri hesaba katması gerekir. Memo’lar yalnızca korumalı bir adrese ulaşan ödemelerde bulunur ve şifrelenir.

## Korumalı İşlemler

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Açıklıyor: Zcash Korumalı İşlemler"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Korumalı bir işlem, ZEC korumalı adresler arasında taşır. Korumalı adresler `u` (birleşik) veya `z` (Sapling) ile başlar. Korumalı işlem gönderdiğinizde siz ve işlem yaptığınız kişiler, varsayılan olarak herkese açık ödeme ağlarında mümkün olmayan bir gizlilik düzeyini koruyabilirsiniz.

Korumalı işlem göndermenin en kolay yolu, kullanmayı planladığınız korumalı havuzları destekleyen bir cüzdan kullanmaktır. Gizlilik için bir cüzdana güvenmeden önce korumalı gönderimi, korumalı alımı ve kullanmayı planladığınız havuzu destekleyip desteklemediğini kontrol edin. Bir borsadan ZEC çekerken borsanın korumalı veya şeffaf para çekme işlemlerini destekleyip desteklemediğini kontrol edin. Yalnızca şeffaf para çekme işlemlerini destekliyorsa fonlar ulaştıktan sonra bunları korumalı işlemleri destekleyen bir cüzdana aktarın.

Fon gönderip almak için korumalı işlemleri kullanmak, gizliliği korumanın ve ödeme verilerinin sızması riskini azaltmanın en iyi yoludur.

## Şeffaf İşlemler

Şeffaf işlemler Bitcoin işlemlerine benzer şekilde çalışır. Şeffaf adresler ve şeffaf değerler dâhil olmak üzere işlem ayrıntıları blokzincirde herkese açık olarak görülebilir. Gizlilik önceliğiniz olduğunda şeffaf işlemlerden kaçınmalısınız.

Borsa veya hizmet korumalı adresleri desteklemediğinde olduğu gibi bazı durumlarda şeffaf adresler hâlâ kullanışlıdır. ZEC şeffaf bir adrese alırsanız sonraki ödemelerinizi yapmadan önce fonları korumalı havuza aktarmayı düşünün.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Zcash korumalı cüzdanları öğrenin!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Basit Bir Benzetme

Şeffaf işlem bir kartpostala benzer. Postacı kartı teslim eder; ancak yolda kartı eline alan herkes mesajı okuyabilir, kimin gönderdiğini ve kimin alacağını görebilir.

Korumalı işlem ise kapalı bir zarfa benzer. Posta hizmeti, gerçek posta ücreti ödenmiş gerçek bir mektubun sistemden geçtiğini doğrular; hiç kimse sahte mektup oluşturamaz veya aynı mektubu iki kez gönderemez. Zarfın içindekiler gönderenle alıcı arasında kalır.

Önemli olan, Zcash’in hangi türü göndereceğinize her ödeme için sizin karar vermenizi sağlamasıdır.

## Korumalı Ödeme Gönderme

Ekranlar cüzdana göre değişse de adımlar aynıdır:

1. **Cüzdanınızın eşitlendiğini** ve güncel olduğunu kontrol edin.
2. **Alıcının adresini yapıştırın veya tarayın.** Birleşik ya da korumalı adres ödemeyi gizli tutar. Şeffaf adres, ödemenin korumalı havuzdan çıkarma işlemi olmasına neden olur.
3. **Tutarı girin** ve isterseniz şifrelenmiş bir memo ekleyin.
4. **Ücreti gözden geçirin.** Cüzdan ücreti sizin için belirler.
5. **Gönderin** ve işlem onaylanana kadar durumunu izleyin.

İlk ödemenizde küçük bir tutar gönderin ve daha fazlasını göndermeden önce ulaştığını doğrulayın.

## Zcash Ücretleri

Ağ ücretini cüzdanınıza hesaplattırın ve göndermeden önce gözden geçirin. Ücretler ZEC cinsinden ödenir: **1 ZEC = 100.000.000 zatoshi**. ABD doları cinsinden ücret ayrıca ZEC döviz kuruna bağlıdır.

### İki ödemenin ücretleri neden farklı olabilir

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation), geleneksel ücreti gönderilen tutarın yüzdesi olarak değil, **mantıksal eylemlere** göre hesaplar:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Mantıksal eylemler, işlemin bileşenlerini ölçer. Örneğin, yalnızca Orchard kullanan bir işlemde Orchard eylemlerinin sayısı esas alınır; yalnızca Sapling kullanan bir işlemde ise harcama ve çıktı sayılarından yüksek olanı esas alınır. Farklı havuzların katkıları toplanır. Şeffaf bileşenler boyuta dayalı bir hesaplama kullanır. ZIP 317 sayfasında Ironwood ve eski Sprout dâhil formülün tamamını görebilirsiniz.

Bu nedenle, alınmış çok sayıda küçük note harcamak veya birden fazla havuz kullanmak, aynı değerdeki daha basit bir ödemeden daha pahalıya mal olabilir. Alıcı sayısı tek başına ücreti hesaplamaya yetmez; para üstü ve dolgu da önemlidir.

Bu örnekler, önceden hesaplanmış bir mantıksal eylem sayısıyla başlar:

| Mantıksal eylemler | Eylem başına 5.000 zatoshi üzerinden | Eylem başına 1.000 zatoshi üzerinden |
| --- | --- | --- |
| 2 | 10.000 zatoshi / 0,0001 ZEC | 2.000 zatoshi / 0,00002 ZEC |
| 3 | 15.000 zatoshi / 0,00015 ZEC | 3.000 zatoshi / 0,00003 ZEC |
| 10 | 50.000 zatoshi / 0,0005 ZEC | 10.000 zatoshi / 0,0001 ZEC |

### Uygulanacak marjinal ücret

**11 Kasım 2026'da kontrol edildi:** ZIP 317 revizyon 2'yi ve öneri olarak [ZIP 2009](https://zips.z.cash/zip-2009) belgesini listeliyor. Revizyon 2'den önce marjinal ücret 5.000 zatoshidir. Revizyon 2, 1.000 zatoshi belirtir ve böylece asgari ücreti 10.000 yerine 2.000 zatoshi yapar.

Öneride Mainnet için **3.590.000** blok yüksekliği (19 Kasım 2026 civarında bekleniyor) ve Testnet için **4.465.026** blok yüksekliği belirtiliyor. Takvim tahmini, etkinleşme koşulu değildir. Cüzdanlar açısından önemli olan, işlemin madencilikle bloğa eklenmesinin beklendiği bloktur; düğümler bir sonraki bloğun yüksekliğini kullanır. Dağıtım ilerledikçe bağlantısı verilen spesifikasyonları ve cüzdanınızın sürüm yönergelerini yeniden kontrol edin.

Bir öneride veya yazılım sürümünde belirtiliyor diye düşük ücreti elle zorlamayın. ZIP 2009, cüzdanlar ücreti benimsemeden önce düğümlerin yeni aktarma politikasını dağıtmasını gerektirir; eski parametreleri kullanan düğümler düşük ücretli işlemi aktarmayı reddedebilir. Testnet ve Mainnet için etkinleşme blok yükseklikleri de farklıdır.

### Tahmin yanlış görünüyorsa

Cüzdanınızın güncel ve eşitlenmiş olduğunu kontrol edin. Ağ ücretini, gönderim hizmetinin para çekme ücretinden ayrı olarak karşılaştırın: hizmetin verdiği fiyat ZIP 317 formülü değildir. Bekleyen bir ödeme için yeniden göndermeden önce aşağıdaki [sorun giderme adımlarını](#troubleshooting-stuck-transactions) izleyin.

ZIP 317 bir cüzdan ve düğüm politikasıdır; bu ücreti zorunlu kılan bir konsensüs kuralı değildir. Geleneksel ücreti ödemek, aktarma uyumluluğunu artırır; işlemin ne zaman onaylanacağını garanti etmez.

## Takılan İşlemleri Sorun Giderme

Bir Zcash işlem, yalnızca cüzdanınızda göründüğü için kesinleşmiş olmaz. Bloka madencilikle eklendikten ve durumunuza yetecek sayıda onay aldıktan sonra olağan kullanım için kesinleşir. Borsalar ve hizmetler, cüzdanın varsayılan olarak gösterdiğinden daha fazla onay isteyebilir.

Son kullanma, sabit bir geri sayım değil, **blok yüksekliğidir**. Sıfır olmayan son kullanma yüksekliğine sahip sıradan bir ödeme, bu yüksekliğin bulunduğu son bloğa kadar madencilikle bloğa eklenebilir. Örneğin, 3539 yüksekliğinde sona eren bir ödeme 3539 numaralı bloğa dâhil edilebilir; 3540 numaralı blok için geç kalınmıştır. Son kullanma yüksekliğinin 0 olması, sıradan bir ödeme için son kullanma olmadığı anlamına gelir. [ZIP 203](https://zips.z.cash/zip-0203) sayfasına bakın.

Varsayılan değerler evrensel son tarihler değildir. ZIP 203, Blossom sonrasında 40 blok belirtmişti; 75 saniyelik hedef aralıkta bu yaklaşık 50 dakikadır. NU7 6 Kasım 2026'da (3.543.405 numaralı blokta) etkinleştirildiğinden beri hedef aralık 25 saniyedir ve ZIP 218, varsayılan olarak 120 blok önerir. Bu da hâlâ yaklaşık 50 dakikadır ([ZIP 218](https://zips.z.cash/zip-0218)). Cüzdan ayarları ve uygulamaları farklı olabilir, gerçek blok aralıkları da değişir. Yeniden gönderme zamanını tahmin etmek yerine belirli işlemin son kullanma yüksekliğini kontrol edin.

Son kullanma, madencilikle bloğa eklenmiş bir ödemeyi geri almaz veya iade işlemi oluşturmaz. İlk işlem madencilikle bloğa eklenmeden sona erdiyse zincir üstünde hiçbir zaman sonuçlanmamıştır. İlişkili fonların yeniden harcanabilir olarak görünmesi için cüzdanınızın eşitlenmesi gerekebilir.

Yeniden göndermeden önce şu karar ağacını kullanın:

1. **Cüzdanınız bir işlem kimliği gösteriyor mu?**
   - Hayırsa cüzdan henüz işlemi oluşturmamış veya ağa yayınlamamış olabilir. Eşitleme durumunu, internet bağlantısını, cüzdan sürümünü ve cüzdan hata mesajlarını kontrol edin.
   - Evetse işlem kimliğini kopyalayın ve devam edin.
2. **İşlem bir blokta onaylandı mı?**
   - Evetse cüzdanınızın, borsanızın, satıcınızın veya hizmetinizin istediği onay sayısına ulaşmasını bekleyin.
   - Hayırsa devam edin.
3. **Madencilikle bloğa eklenmemiş işlemin sıfır olmayan son kullanma yüksekliği geçti mi?**
   - Hayırsa aynı ödemeyi elle yeniden göndermeyin. İlk işlem hâlâ onaylanabilir.
   - Evetse cüzdanın eşitlenmesini bekleyin ve ilk işlemin bu yükseklikte veya daha önce madencilikle bloğa eklenmediğini doğrulayın. Ardından gerekirse yeni bir işlem oluşturmak için cüzdanın yönergelerini izleyin.
4. **İşlem bir sunucuda veya blok gezgininde görünüyor, diğerinde görünmüyor mu?**
   - Bunu, işlemin başarısız olduğunun kanıtı olarak değil, ağ görünürlüğü sorunu olarak değerlendirin. Farklı düğümler farklı bellek havuzu görünümlerine sahip olabilir.
   - Bekleyin, cüzdanınızı yeniden eşitleyin veya cüzdanınız destekliyorsa başka bir güvenilir sunucuya geçin.
5. **İşlem onaylanmış göründükten sonra kayboldu mu?**
   - Kısa süreli bir zincir yeniden düzenlemesi, işlemi geçici olarak en iyi zincirden çıkarabilir.
   - Daha fazla blok bekleyin. İşlem geri dönerse onayları beklemeyi sürdürün. Geri dönmez ve daha sonra süresi dolarsa yeni bir işlem oluşturun.
6. **Cüzdan sizden yeniden göndermenizi mi istiyor?**
   - Önceki işlemin süresinin dolduğunu, başarısız olduğunu veya artık geçerli olmadığını kontrol ettikten sonra cüzdanın güncel yönergelerini izleyin.
   - Emin değilseniz yeniden göndermeden önce destek ekibine danışın.

## Bekleyen, Süresi Dolan, Düşen ve Yeniden Düzenlenen İşlemler

- **Beklemede**, işlemin oluşturulduğu veya ağa yayınlandığı ancak henüz madencilikle bir bloğa eklenmediği anlamına gelir.
- **Süresi doldu**, işlemin son kullanma blok yüksekliğinin geçtiği anlamına gelir. ZIP 203 uyarınca son kullanma yüksekliği olan bir işlem bu yükseklik geçtikten sonra madencilikle bloğa eklenemez.
- **Düştü**, bir veya daha fazla düğümün işlemi artık bellek havuzunda tutmadığı anlamına gelir. Bu durum son kullanma, düşük ücret, bellek havuzu politikası, yeniden başlatma davranışı veya aktarma farklılıkları nedeniyle yaşanabilir.
- **Yeniden düzenlendi**, işlemi daha önce içeren bir bloğun artık en iyi zincirin parçası olmadığı anlamına gelir. İşlem daha sonra yeniden madencilikle bir bloğa eklenebilir veya hâlâ geçerliyse beklemede durumuna dönebilir.

## Yeniden Göndermemeniz Gereken Durumlar

Bir işlem beklemede, yavaş veya bir blok gezgininde görünmüyor diye hemen yeniden göndermeyin. Çok erken yeniden göndermek kafa karışıklığına yol açabilir ve cüzdanın yeni ödemeyi oluşturma biçimine bağlı olarak iki kez ödeme yapma riski doğurabilir.

Şu durumlarda önce bekleyin veya destek alın:

- İşlemin bir kimliği vardır ve süresi dolmamıştır.
- Bir sunucu işlemi gösterirken diğeri göstermiyordur.
- İşlem kısa süre önce madencilikle bloğa eklenmiş ancak olası bir yeniden düzenlemeden sonra onaylarını kaybetmiştir.
- Alıcı hizmet onayları saymayı henüz tamamlamamıştır.
- Cüzdanınız hâlâ eşitleniyordur.

Genellikle yalnızca cüzdan işlemi açıkça süresi dolmuş veya başarısız olarak işaretledikten ya da destek ekibi ilk işlemin onaylanamayacağını doğruladıktan sonra yeniden göndermek daha güvenlidir.

## Gizliliği Koruyarak Kontrol Etme

Gerekenden fazla bilgi açığa çıkarmadan temel işlem durumunu kontrol edebilirsiniz:

- Cüzdanınızın tamamen eşitlenip eşitlenmediğini kontrol edin.
- Cüzdan uygulamasının güncel olup olmadığını kontrol edin.
- İşlemin bir kimliği olup olmadığını kontrol edin.
- İşlemin onaylanmış, beklemede, süresi dolmuş veya başarısız durumda olup olmadığını kontrol edin.
- Cüzdanınız gösteriyorsa güncel blok yüksekliğini kontrol edin ve işlem son kullanma yüksekliğiyle karşılaştırın.
- Şeffaf işlemler için bir blok gezgini herkese açık işlemi, adresleri, değerleri ve onayları gösterebilir.
- Korumalı işlemler için bir blok gezgini işlemin var olduğunu gösterebilir ancak korumalı göndereni, alıcıyı, tutarı veya memo ayrıntılarını gösteremez.

## Herkese Açık Olarak Paylaşmamanız Gerekenler

Şunları herkese açık sohbetlerde, sosyal medyada veya sorun takip sistemlerinde asla paylaşmayın:

- Seed phrase veya kurtarma ifadesi
- Harcama anahtarı, özel anahtar veya cüzdan yedeği
- Full Viewing Key
- Bakiyeleri, tam adresleri, memo’ları, QR kodlarını veya borsa hesap bilgilerini gösteren ekran görüntüleri
- Kimlik belgeleri veya hesap kurtarma kayıtları

İşlem kimliği zincirde herkese açıktır; ancak yine de destek talebinizi kimliğinizle ilişkilendirebilir. Gizlilik sizin için önemliyse kimliği yalnızca güvenilir bir destek kanalıyla paylaşın.

## Destek Ekiplerinin İhtiyaç Duydukları

Cüzdan, borsa veya hizmet desteğinden yardım isterken yalnızca işe yarayacak en az bilgiyi paylaşın:

- Cüzdanın veya hizmetin adı
- Uygulama sürümü ve işletim sistemi
- İşlemin korumalı, şeffaf ya da korumalı ve şeffaf adresler arasında olup olmadığı
- Paylaşmakta sakınca görmüyorsanız işlem kimliği
- Gönderimin yaklaşık zamanı
- Cüzdanın tamamen eşitlenip eşitlenmediği
- Cüzdanda görünen güncel durum
- Özel verileri kaldırılmış tam hata mesajı
- Bakiyelerin, adreslerin, memo’ların ve hesap bilgilerinin gizlendiği ekran görüntüsü

Destek ekiplerinin kurtarma ifadenize, harcama anahtarınıza, özel anahtarınıza veya tam görüntüleme anahtarınıza ihtiyacı yoktur.

## Sık Yapılan Hatalar

- **ZEC listeleyen her cüzdanın bu varlığı gizli biçimde gönderebildiğini varsaymak.** Bazı çoklu kripto para cüzdanları yalnızca Zcash şeffaf tarafını destekler. Gizlilik için kullanmadan önce cüzdanın desteklediği havuzları kontrol edin. [Cüzdanlar](https://zechub.wiki/using-zcash/wallets) sayfasında her seçenek için bu bilgi listelenir.
- **Şeffaf bir adrese para çekip fonları orada bırakmak.** Para çekme işlemi herkese açıktır ve bu adresten sonraki her hareket de herkese açık kalır. Fonlar ulaştığında onları korumalı havuza aktarın.
- **Gizliliği yalnızca bir kez açacağınız bir özellik sanmak.** Her işlem ayrı bir seçimdir. Bugün korumalı gönderim yapmak, geçen hafta yaptığınız şeffaf ödemeyi geri almaz.
- **Her şey için aynı şeffaf adresi kullanmak.** Şeffaf etkinlik kalıcı olarak görünür olduğundan, aynı adresi tekrar kullanmak zamanla ilişkilendirilmesi gerekmeyen ödemeleri birbirine bağlar.
- **Güncel olmayan varsayılan ücretle göndermek.** ZIP 317 benimsememiş cüzdanlar hâlâ eski sabit ücreti gönderebilir ve bu da işlemin onaylanmadan beklemesine neden olabilir.
- **Süre dolmadan yeniden göndermek.** Bekleyen bir işlem, süresi dolana kadar hâlâ onaylanabilir. Yeni bir ödeme oluşturmadan önce son kullanma durumunu kontrol edin.

## Not

ZEC kullanmanın en güvenli yolunun, gönderen, alıcı, cüzdan ve hizmetin tümü desteklediğinde korumalı işlemleri kullanmak olduğunu lütfen unutmayın. Bazı cüzdanlar ve borsalar, birden fazla Zcash alıcı türünü tek bir adreste birleştirebilen [birleşik adresleri](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.) destekler.

## Kaynaklar

- [ZIP 203: İşlem Sona Erme](https://zips.z.cash/zip-0203)
- [ZIP 317: Orantılı Transfer Ücreti Mekanizması](https://zips.z.cash/zip-0317)
- [Zcash ZIP’leri](https://zips.z.cash/)

## İlgili Sayfalar

- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların korumalı gönderimi desteklediği ve hangilerinin yalnızca şeffaf olduğu
- [Ödeme açıklamaları](/zcash-tech/payment-disclosures) - gönderenin tek bir korumalı ödemenin seçilmiş ayrıntılarını nasıl kanıtlayabileceği
- [Korumalı Havuzlar](/using-zcash/shielded-pools) - korumalı fonlarınızın bulunduğu havuzlar Sapling ve Orchard
- [Memo’lar](/using-zcash/memos) - korumalı bir işlemle gönderilebilen şifrelenmiş mesajlar
- [Şeffaf Borsa Adresleri](/using-zcash/transparent-exchange-addresses) - TEX adresleri ve borsaların bunları neden kullandığı
- [Gözetimli Borsalar](/using-zcash/custodial-exchanges) - hangi borsaların korumalı para çekme işlemlerini desteklediği

## ZEC - ZAT Dönüştürücü
