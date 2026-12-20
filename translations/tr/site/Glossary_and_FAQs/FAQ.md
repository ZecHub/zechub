# Sıkça Sorulan Sorular

Zcash hakkında en sık sorulan soruların listesi. Zcash istemcisinde sorun giderme için lütfen [resmî sorun giderme kılavuzuna](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html) bakın.

## Hızlı yanıtlar

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Temel bilgiler

<FaqItem q="What is Zcash?">

Zcash, hızlı, gizli işlemler ve düşük ücretler sunan dijital bir para birimidir. Gizlilik, Zcash’ın temel özelliğidir. Tüm işlemleri şifrelemek için sıfır bilgi kanıtlarının (zero-knowledge proofs) kullanımına öncülük etmiştir.

Anında, mobil, güvenli ve gizli ödemeler için çeşitli cüzdanlar mevcuttur: [Cüzdanlar](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

ZEC’ı [gözetimli borsalardan](/using-zcash/custodial-exchanges), [DEX’lerden](/using-zcash/dex) veya [merkezi takas platformlarından](/using-zcash/centralized-swaps) satın alabilirsiniz.

Zcash’ı eşler arası olarak da satın alabilir veya madencilik yaparak edinebilirsiniz.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash, Bitcoin veya Ethereum’dan temelde daha gizlidir. Hızlı blok süreleri (NU7 Kasım 2026’da etkinleştirildiğinden bu yana 25 saniye; öncesinde 75 saniyeydi), düşük ücretler ve düzenli yükseltmeler sunar.

Kullanıcılar **Şeffaf** veya **Korumalı** işlemler arasında seçim yapabilir. Daha fazla bilgi için [Korumalı Bir Ekosistem](https://electriccoin.co/blog/shielded-ecosystem) sayfasına bakın.

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Evet.** Zcash, korumalı işlemlerde gönderici, tutar ve alıcı verilerini şifreler.

Zcash şunları **yapmaz**:

- Çoklu imzalı işlemleri şifrelemez (FROST entegrasyonu beklemede)
- Şeffaf işlemlerle ilişkilendirilmeye karşı koruma sağlamaz
- IP adreslerini gizlemez

Daha fazla bilgi: [Korumalı Bir Ekosistem](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

Protokol, **Zcash İyileştirme Önerisi (ZIP)** süreciyle yönetilir. Herkes bir ZIP taslağı sunabilir. Taslaklar topluluk tarafından tartışılır ve ZIP editörleri tarafından kabul edilir veya reddedilir:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Kararlar spesifikasyona yazılır ve ağ tarafından benimsendiklerinde zincir üstünde onaylanır.

</FaqItem>

## Gönderme ve alma

<FaqItem q="Where is my Transaction?">

Önce [blok gezginleri hakkındaki kılavuzumuzu](/guides/blockchain-explorers) okuyun. Ardından [Zcash Blok Gezgini](https://mainnet.zcashexplorer.app) sayfasını kontrol edin.

Sabit bir 25 dakikalık sona erme süresi veya otomatik para iadesi sayacı yoktur. Cüzdanınızın kaydettiği sona erme yüksekliğini ve ilk ödemenin madenciliğinin yapılıp yapılmadığını kontrol edin. Ödeme madenciliği yapılmadan süresi dolduysa zincir üstünde kesinleşmemiştir; sürenin dolması bir para iadesi işlemi oluşturmaz. Cüzdanınızın yeniden deneme yönergelerini izlemeye başlamadan önce eşitlenmesini bekleyin. [işlem sorunlarını giderme](/using-zcash/transactions#troubleshooting-stuck-transactions) ve [ZIP 203](https://zips.z.cash/zip-0203) sayfalarına bakın.

**Bir işlemin görünmemesinin yaygın nedenleri:**

- Bağlantının kesilmesi
- İşlem ücretinin çok düşük olması
- Ağın aşırı yüklenmesi
- Çok fazla şeffaf girdi olması (boyutun çok büyük olması)

**Başarılı olmak için ipuçları:**

- Kararlı bir bağlantı kullanın
- Standart ücreti ödeyin (öncelik için daha yüksek ücret ödeyin)
- Bekleyip daha sonra yeniden deneyin
- İşlemi küçük tutmak için daha az girdi kullanın

</FaqItem>

## Yazılım ve ağ yükseltmeleri

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd kullanımdan kaldırıldı. 6.20.0 sürümü 18 Temmuz 2026’da 3417100 numaralı blokta kendini kapattı ve Ironwood’ı (NU6.3) hiçbir zaman desteklemedi; bu nedenle yükseltilebilecek daha yeni bir sürüm yok.

Bunun yerine Z3 yığınını çalıştırın. Üç program, zcashd’ın tek başına yaptığı işi paylaşır:

- **[Zebra](/zcash-tech/zebra-full-node)** Zincir’i doğrular
- **[Zaino](/zcash-tech/zaino)** Zincir’i dizine ekler ve cüzdan verilerini sunar
- **[Zallet](/zcash-tech/zallet)** paranızı saklar

[Zakura](/zcash-tech/zakura-node) alternatif bir tam düğümdür. Ayrıca kendi üzerinde zcashd çalıştırır; bu, başka yazılımlar hâlâ eski arayüzü bekliyorsa yardımcı olur.

[geçiş kılavuzuyla](/guides/migration-guide-zcashd-to-zebrad-zallet) başlayın.

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet mevcut bir `wallet.dat` cüzdanını taşır; böylece paranız ve adresleriniz sizde kalır.

Önce `wallet.dat` yedeğini alın, ardından [geçiş kılavuzunu](/guides/migration-guide-zcashd-to-zebrad-zallet) izleyin. Zallet içindeki bakiyenizi doğrulayana kadar bu yedeği saklayın.

[Zallet hızlı başvuru](/using-zcash/zallet-quick-reference-guide), geçişi tamamladıktan sonra günlük komutları kapsar.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood, 28 Temmuz 2026’dan beri ana ağda etkin olan NU6.3 ağ yükseltmesidir (network upgrade). Düzeltilmiş bir devre üzerine kurulu korumalı bir havuz ekler ve eski [Orchard](/using-zcash/shielded-pools) havuzunu mühürler; böylece hiç kimsenin ZEC uydurmadığı doğrulanabilir.

**Korumalı paranız varsa, taşınması gerekebilir.** Değer, Orchard’dan yalnızca [turnike](/zcash-tech/the-turnstile) aracılığıyla çıkar ve cüzdanlar bu taşımayı farklı zamanlarda, farklı şekillerde gerçekleştirir. Herhangi bir şeyi elle taşımadan önce cüzdan sağlayıcınıza danışın.

Nelerin değiştiğini ve nedenini öğrenmek için [Ironwood](/zcash-tech/ironwood) sayfasını okuyun.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)**, zcashd’ın doğrudan yerine geçen seçenektir ve geçiş kılavuzunda varsayılan düğümdür. Aksini gerektiren bir nedeniniz yoksa bunu seçin.

**[Zakura](/zcash-tech/zakura-node)**, ölçeklenebilirliği hedefleyen, eşitlemesi daha hızlı ve yerel blok budama özelliğine sahip ikinci bir uygulamadır. Bu özelliklere ihtiyacınız varsa veya hâlâ zcashd ile iletişim kuran yazılımlara bağımlıysanız bunu seçin.

Her ikisi de aynı Zincir’i doğrular; dolayısıyla bu, konsensüsle değil işletim tercihleriyle ilgili bir seçimdir.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

[Zcash Kütüphanesi](/glossary-and-faqs/zcash-library) sayfasına bakın. Bu sayfada düğüm ve cüzdan yazılımları, korumalı havuzlar ve en sık karşılaşılan ZIP numaraları yer alır.

</FaqItem>

## Sık karşılaşılan bazı yanlış anlamalar

| Yanlış anlama | Doğru yanıt |
| --- | --- |
| Zcash merkezi bir coin midir? | Hayır. Bir ticari marka anlaşması, Zcash Foundation veya ECC’ın topluluk konsensüsüne aykırı hareket etmesini önler. Yönetişimin merkeziyetsiz olduğu kanıtlanmıştır (bkz. [Messari raporu](https://messari.io/report/decentralizing-zcash)). Topluluk anketleri, ZecHub ve Zcash Foundation A/V Club geniş katılım sağlar. |
| Zcash’ın arka kapısı var mı? | Hayır. Ne Zcash ne de geliştirdiğimiz herhangi bir kriptografik yazılım arka kapı içerir; bundan sonra da içermeyecektir. |
| Zcash bir şirket tarafından mı kontrol ediliyor? | Yanlış. Araştırma için şirketlerle ortaklıklar kursak da Zcash merkeziyetsizliğe bağlılığını sürdürmektedir. Birden fazla özerk kuruluş, kendi gözetiminde saklama ve gizlilik hakları için birlikte çalışır. |
| Zcash, diğer gizlilik coin’lerine kıyasla sınırlı gizlilik sunar | Hayır. Monero/Grin tarzı gizlilik, etkisiz hâle getirilebilen şaşırtmacalara dayanır. Zcash, tüm korumalı işlem verilerini şifreler; böylece havuzdaki her işlem birbirinden ayırt edilemez. [Yeterince Gizli Değil mi?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/) sayfasına bakın. |

**Son güncelleme:** Ekim 2026  
**Katkıda bulunmak ister misiniz?** [GitHub üzerinde bu sayfayı düzenleyin](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
