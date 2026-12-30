# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="finance icon"/> ABD'de kâr amacı gütmeyen kuruluş olarak gizli ZEC bağışlarını kabul edin

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Orta düzey - 10 dk
</span>

> Bu sayfa genel bilgilendirme amaçlıdır; hukuki veya vergi danışmanlığı değildir. ABD vergi kuralları değişebileceğinden her adımı muhasebecinize veya vergi danışmanınıza danışarak kontrol edin. Aşağıdaki her kural, Ekim 2026'da Publication 526 (2025 beyannameleri için) ve Form 8283'ün (Aralık 2025 sürümü) esas alındığı IRS kaynağına bağlanır. IRS sanal para birimi SSS'si 2025 öncesi işlemler için yazılmıştır; bu nedenle güncel yönergelerle karşılaştırıp kontrol edin.

ABD'deki hayır kurumları, bağışçıların ve bakiyelerin gizliliğini korurken ZEC kabul edebilir. Bağışları kuruluşun kontrolündeki korumalı bir cüzdanda tutun, bağışçılara ihtiyaç duydukları makbuzları ve IRS formlarını verin ve muhasebecinizin inceleyebileceği kayıtlar tutun.

Bu kılavuz 501(c)(3) hayır kurumlarının, kiliselerin ve topluluk gruplarının saymanları, muhasebe görevlileri ve yönetim kurulu üyeleri ile kâr amacı gütmeyen bir kuruluşun kendilerinden neye ihtiyaç duyduğunu öğrenmek isteyen bağışçılar içindir. Bireyler ve içerik üreticileri için [Bağışları Gizli Olarak Alın](/zcash-use-cases/receive-donations-privately) sayfasına bakın.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Sorun

ABD'deki hayır kurumlarına yönelik kripto bağış hizmetlerinin çoğu size şeffaf bir adres verir veya bağışı sizin için bu adres üzerinden dönüştürür. Şeffaf bir adreste herkes her bağışı, tutarını ve bakiyenizi görebilir. Bilerek gizli şekilde bağış yapan bir bağışçı, bağış hesaba ulaştığı anda bu gizliliği kaybeder.

Kâr amacı gütmeyen kuruluşların ayrıca bireylerde olmayan evrak işleri de vardır: bağışçı makbuzları, daha büyük bağışlar için IRS formları ve yıllık beyanname. İlk bağış gelmeden önce bunları planladığınız sürece hem gizliliği hem de evrak işlerini yönetebilirsiniz.

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Neler gizli kalır, neler kalmaz?

| | Korumalı adresinize yapılan korumalı bağış |
|---|---|
| Kamuoyu | Bağışçıyı, adresinizi veya tutarı göremez |
| Kuruluşunuz | Tutarı ve varsa memo'yu görür; bağışçıyı yalnızca kendisi söylerse görür |
| Muhasebeciniz | Örneğin bir [görüntüleme anahtarı](/zcash-tech/viewing-keys) ile paylaştığınız bilgileri görür |
| Satış yaptığınızda | Borsanız yalnızca şeffaf yatırımları kabul ediyorsa korumalı havuzdan çıkardığınız tutar herkese açık olur (bkz. [turnike](/zcash-tech/the-turnstile)) |

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> İhtiyaç duyacaklarınız

- Kripto para birimini kapsayan ve yönetim kurulunuz tarafından onaylanmış bir bağış kabul politikası
- Kuruluşun kontrolünde, korumalı adresleri olan bir [cüzdan](/using-zcash/wallets)
- ZEC'ı dolara çevirmeyi planlıyorsanız kuruluş adına açılmış bir borsa hesabı
- Ayni bağışlarla ilgili deneyimi olan bir muhasebeci

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Adım adım kılavuz

### 1. Adım: Politikanıza karar verin

Aşağıdakileri yazılı hale getirin ve yönetim kurulunuza onaylatın:
- Fonları kimlerin aktarabileceğini ve her aktarımın iki kişi tarafından onaylanmasının gerekip gerekmediğini
- Her bağışı hemen mi satacağınızı yoksa bir kısmını mı tutacağınızı ZEC
- Anonim bağışları kabul edip etmeyeceğinizi ve ediyorsanız hangi tutara kadar kabul edeceğinizi

### 2. Adım: Kuruluşun kontrol ettiği bir cüzdan oluşturun

- Cüzdanı kişisel bir telefonda değil, kuruluşa ait bir cihazda oluşturun
- Kurtarma ifadesini çevrimdışı olarak saklayın ve buna ayrı ayrı erişebilecek iki görevli belirleyin
- Ortak kontrol için [Özel Bir Topluluk Hazinesi İşletin](/zcash-use-cases/private-community-treasury) sayfasına bakın

### 3. Adım: Korumalı bir adres yayınlayın

- Bağış sayfanızda yalnızca korumalı adres paylaşın. Bir [birleşik adres](/using-zcash/unified-addresses) `u1` ile başlar; ancak şeffaf bir alıcı da içerebilir ve yalnızca şeffaf adresleri destekleyen bir cüzdandan gelen bağış herkese açık şekilde ulaşır. Cüzdanınızda yalnızca korumalı adres seçeneği varsa onu kullanın.
- Şeffaf bir adres yayınlamayın (`t1` veya `t3` ile başlar)
- Makbuz isteyen bağışçılardan e-posta adreslerini [memo](/using-zcash/memos) alanına yazmalarını isteyin. Memo şifrelenir; bu nedenle yalnızca kuruluşunuz okuyabilir.

### 4. Adım: Her bağışı kaydedin

Her bağış için aşağıdakileri kaydedin:
- Alındığı tarih ve saat
- ZEC cinsinden tutarı
- O tarihteki ABD doları cinsinden değeri ve kullandığınız fiyat kaynağı
- İşlem kimliği ve memo

IRS, ZEC'ı mülk olarak kabul eder ([Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)); bu nedenle kayıtlarınızda ayni katkı olarak yer alır. Muhasebecinize salt okunur erişim vermek için [Korumalı ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) ile Kayıt Tutma sayfasına bakın.

### 5. Adım: 250 $ veya üzerindeki bağışlar için makbuz verin

Bağışçı, sizden yazılı bir makbuz almadan tek seferde 250 $ veya üzerindeki bir bağışı vergiden düşemez ([Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)). ZEC bağış için şunları ekleyin:
- Kuruluşunuzun adı
- Bağışı aldığınız tarih
- Bağışın açıklaması; örneğin "1,5 ZEC". Bağışa dolar cinsinden değer biçmeyin; bu bağışçının sorumluluğundadır.
- Karşılığında herhangi bir şey verip vermediğiniz; örneğin "Bu katkı karşılığında herhangi bir mal veya hizmet sağlanmamıştır."

Bağışçı, vergi beyannamesini vermeden önce makbuzu almış olmalıdır ([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)). Kuruluşlar genellikle makbuzu sonraki yılın 31 Ocak tarihine kadar gönderir; hemen göndermek en kolayıdır.

### 6. Adım: 5.000 $ üzerindeki bağışlar için Form 8283'ü imzalayın

Bağışçı 5.000 $'dan fazla indirim talep ederse nitelikli bir değerleme yaptırması gerekir. Kripto, halka açık olarak işlem gören menkul kıymet sayılmadığından bu bağış için değerleme gerekir ([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf), [CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)). Bağışçı size [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) belgesini getirir ve siz B Bölümü'nün bağış alan kısmını imzalarsınız. İmzanız, ZEC'ı o tarihte teslim aldığınızı doğrular; bağışçının belirttiği değeri doğrulamaz ([IRS SSS, Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### 7. Adım: Gerekirse dolara çevirin

- Hangi borsaların korumalı yatırımları kabul ettiğini [Gözetimli Borsalar](/using-zcash/custodial-exchanges) sayfasından kontrol edin. Birçoğu yalnızca şeffaf yatırımları kabul eder.
- Borsanız yalnızca şeffaf yatırımları kabul ediyorsa satış yaptığınız sırada ZEC'ı korumalı cüzdanınızdan tek seferde borsaya aktarın. Bu tutar herkese açık olur, ancak diğer bağışlarınız ve bakiyeniz gizli kalır.
- ZEC'ı aldıktan sonraki 3 yıl içinde satarsanız ve bağışçının Form 8283'ünün B Bölümü'nü imzaladıysanız, satıştan sonraki 125 gün içinde [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)'yi verin ve bir kopyasını bağışçıya gönderin ([IRS SSS, Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### 8. Adım: Yıllık beyannamenizde bildirin

ZEC bağışları, Form 990 serisi beyannamenizde ayni katkı olarak bildirin; size uygulanıyorsa [Schedule M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990)'i de ekleyin. Anonim bağışları nasıl listeleyeceğinizi muhasebecinize sorun.

<br/>

## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="user icon"/> Anonim bağışçılar: Neler talep edebilir, neler edemezler?

- Kamuoyundan gizli kalmak, sizden anonim kalmakla aynı şey değildir. Bağışçı gizli şekilde bağış yapıp makbuz almak için e-posta adresini memo'ya yazabilir.
- Size anonim kalmayı tercih eden bir bağışçı makbuz alamaz; dolayısıyla tek seferde 250 $ veya üzerindeki bir bağışı vergiden düşemez.
- Bağış 5.000 $'ı aşarsa bağışçının ayrıca değerleme yaptırması ve Form 8283'ü imzalatması gerekir; bu da kim olduğunu size bildirmesi anlamına gelir.
- Bağışçı açısından, bir yıldan uzun süre elde tutulan ZEC bağışı genellikle gerçeğe uygun piyasa değeri üzerinden vergiden düşülebilir ve bağış için sermaye kazancı vergisi ödemez ([IRS SSS, Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

Bağış sayfanızda bu bilgiyi belirtin; böylece bağışçılar bağış yapmadan önce seçimlerini yapabilir.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kaçınılması gereken yaygın hatalar

- Bağışları bir personelin kişisel cüzdanında tutmak
- Bağış adresi olarak şeffaf bir adres veya borsa yatırma adresi yayınlamak
- Makbuza dolar cinsinden değer yazmak
- 3 yıl içinde satış yapıp Form 8282'yi vermeyi unutmak
- Anonim bağışçılara vergi indirimi vaat etmek

<br/>

## Kaynaklar

- [IRS: Sanal para birimi işlemleri hakkında sık sorulan sorular](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions) (Q34–Q37 hayır kurumları hakkındadır)
- [IRS Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [IRS Publication 1771: Hayır amaçlı katkılar, belgelendirme ve açıklama](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [IRS Publication 526: Hayır amaçlı katkılar](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [IRS Publication 561: Bağışlanan mülkün değerinin belirlenmesi](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [IRS Chief Counsel Advice 202302012: Kripto bağışları için değerlemeler](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) ve [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> İlgili sayfalar

- [Bağışları Gizli Olarak Alın](/zcash-use-cases/receive-donations-privately) - bireyler için aynı yaklaşım
- [Korumalı ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) ile Kayıt Tutma - kayıtlarınız için memolar ve görüntüleme anahtarları
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys) - muhasebeci veya denetçiye salt okunur erişim
- [Turnike](/zcash-tech/the-turnstile) - ZEC korumalı bir havuzdan çıktığında nelerin herkese açık hale geldiği

<br/>

## Sonraki adım

- [Bağış Yapılabilecek Yerler ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>
