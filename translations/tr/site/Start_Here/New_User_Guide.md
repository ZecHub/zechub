<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Yeni Kullanıcı Rehberi


Zcash konusunda yeni misiniz? Bu rehber, sıfırdan başlayıp ilk gizli ödemenizi yapmanıza yardımcı olur. Daha önce hiç ZEC sahibi olmamış kişiler için hazırlanmıştır ve daha fazla ayrıntı istediğinizde her adım sizi daha kapsamlı bir sayfaya yönlendirir.

## İzlenecek yol

<div className="hidden md:block">

| Adım | Ne yapacaksınız | Neden önemli |
| --- | --- | --- |
| 1. ZEC satın alın | Bir borsadan veya takas hizmetinden ZEC alın | Ağı kullanmak için bu para birimine ihtiyacınız var |
| 2. Cüzdan kurun | Korumalı (shielded) bir cüzdan yükleyin ve kurtarma ifadenizi yedekleyin | Anahtarlar sizde olur, borsada değil |
| 3. Para çekin | ZEC tutarınızı borsadan cüzdanınıza gönderin | Artık paralarınız sizin kontrolünüzde |
| 4. Ödeme gönderin | Küçük bir korumalı işlem (transaction) yapın | Her şeyin çalıştığını doğrulamış olursunuz |
| 5. Topluluğa katılın | Forumda veya Discord üzerinde soru sorun | Diğer kullanıcılardan yardım alırsınız |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. ZEC satın alın**

Bir borsadan veya takas hizmetinden ZEC alın

*Neden önemli:* Ağı kullanmak için bu para birimine ihtiyacınız var

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. Cüzdan kurun**

Korumalı bir cüzdan yükleyin ve kurtarma ifadenizi yedekleyin

*Neden önemli:* Anahtarlar sizde olur, borsada değil

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. Para çekin**

ZEC tutarınızı borsadan cüzdanınıza gönderin

*Neden önemli:* Artık paralarınız sizin kontrolünüzde

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. Ödeme gönderin**

Küçük bir korumalı işlem yapın

*Neden önemli:* Her şeyin çalıştığını doğrulamış olursunuz

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. Topluluğa katılın**

Forumda veya Discord üzerinde soru sorun

*Neden önemli:* Diğer kullanıcılardan yardım alırsınız

</div>

</div>

Bir ZEC’ın tamamını satın almanız gerekmez. ZEC bölünebilir, bu nedenle küçük bir miktarla başlayabilirsiniz.

## 1. ZEC satın alın

Zcash ağını kullanmak için bu ağın para birimi olan ZEC gerekir. [borsa listesi](/using-zcash/custodial-exchanges) içinden bir borsa seçin veya takas hizmetleri ve [ZEC satın almanın](/using-zcash/buying-zec) diğer yolları için ilgili sayfaya bakın.

Desteklenen ülkeler, ücretler ve para çekme seçenekleri hizmete göre değişir ve zamanla güncellenir; bu nedenle satın almadan önce hizmetin kendi sitesini kontrol edin. Küçük bir miktarla başlayın.

## 2. Cüzdan kurun

Bir borsa paralarınızı sizin için tutar. Kontrolü sizde olan bir cüzdan ise paralarınızı kendinizin tutmasını sağlar; bu yüzden insanlar “Anahtarlarınız sizde değilse, paralarınız da sizde değildir” der. [Ledger makalesi](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) bu fikri açıklar.

**Korumalı bir cüzdan** seçin; çünkü korumalı cüzdanlar, ZEC’ı farklı kılan gizliliği sağlar. [Cüzdanlar](/using-zcash/wallets) sayfasında hepsi cihaz, özellik ve duruma göre karşılaştırılır. Başlamak için şu cüzdanlar iyi birer seçenektir:

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

Bu videoda korumalı cüzdanlar inceleniyor:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### Kurtarma ifadenizi yedekleyin

Cüzdanınız **kurtarma ifadenizi (seed phrase)** yedeklemenizi istediğinde, ifadeyi kâğıda yazın ve çevrimdışı bir yerde saklayın.

- Bu ifadeye sahip olan herkes paranızı alabilir ve hiç kimse sizin için ifadeyi kurtaramaz.
- İfadenizi asla kimseyle paylaşmayın; ekran görüntüsü olarak veya buluttaki bir notta saklamayın.
- Cüzdana para yatırmadan önce yazdığınız ifadenin doğru olduğunu kontrol edin.

## 3. ZEC tutarınızı cüzdanınıza çekin

Cüzdanınızı açın, para alacağınız adresi kopyalayın ve borsanın para çekme formuna yapıştırın. Onaylamadan önce adresin ilk ve son karakterlerini kontrol edin.

Kullanacağınız adres, para çekme işleminin ne kadar gizli olacağını belirler:

<div className="hidden md:block">

| Adres | Nedir? | Ne yapmalı? |
| --- | --- | --- |
| Korumalı veya birleşik | Alıcıyı ve tutarı zincir üstünde (on-chain) gizler | Borsa kabul ediyorsa her zaman bunu kullanın |
| Şeffaf | Bitcoin adresi gibi herkese açıktır | Yalnızca borsa bunu gerektiriyorsa kullanın; ardından paralar cüzdanınıza ulaştıktan sonra cüzdanınızın içinden korumalı hâle getirin |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Korumalı veya birleşik**

Alıcıyı ve tutarı zincir üstünde gizler

*Ne yapmalı:* Borsa kabul ediyorsa her zaman bunu kullanın

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Şeffaf**

Bitcoin adresi gibi herkese açıktır

*Ne yapmalı:* Yalnızca borsa bunu gerektiriyorsa kullanın; ardından paralar cüzdanınıza ulaştıktan sonra cüzdanınızın içinden korumalı hâle getirin

</div>

</div>

Önce küçük bir miktar çekin, ulaşmasını bekleyin ve ardından kalanını gönderin.

Bu videoda adımlar gösteriliyor. Videoda cüzdanın önceki adı olan Zashi kullanılıyor; cüzdanın adı artık ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. Korumalı bir işlem gönderin

ZEC cüzdanınıza ulaştığında korumalı bir ödeme gönderebilirsiniz. Korumalı bir işlem göndereni, alıcıyı ve tutarı gizler. Önce küçük bir test tutarı gönderin, ulaştığını doğrulayın ve sonra daha büyük tutarlar gönderin. [İşlemler](/using-zcash/transactions) sayfasında gönderme ve alma işlemlerinin nasıl yapıldığı açıklanır.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. Topluluğa katılın

[Zcash Topluluk Forumu](https://forum.zcashcommunity.com/), topluluğun Zcash hakkındaki her şeyi tartıştığı yerdir; ayrıca bir [Discord sunucusu](https://discord.gg/zcash) da vardır. Sohbetler teknik konulara girebilir, ancak yeni katılanlar da hoş karşılanır ve soru sormakta sakınca yoktur.

## Sık yapılan hatalar

- **ZEC’ı borsada bırakmak.** Anahtarlar borsanın kontrolündedir. Paralarınızı kendi cüzdanınıza çekin.
- **Kurtarma ifadesini kaybetmek.** İfade olmadan kurtarma mümkün değildir. İfadenizi asla kimseyle paylaşmayın veya ekran görüntüsü olarak saklamayın.
- **İlk seferde büyük bir ödeme göndermek.** Önce küçük bir miktar gönderin ve ulaştığını doğrulayın.
- **Yanlışlıkla şeffaf bir adrese göndermek.** Şeffaf ödemeler herkese açıktır. Gizlilik istediğinizde korumalı veya birleşik bir adres kullanın.
- **Paraları şeffaf bir adreste bırakmak.** Paralar ulaşır ulaşmaz onları korumalı hâle getirin.

## Bundan sonra ne öğrenmeli?

- [Zcash Temel Bilgiler](/start-here/what-is-zec-and-zcash): Başlamadan önce ZEC ve Zcash’ın ne olduğunu öğrenin
- [Korumalı Havuzlar](/using-zcash/shielded-pools): Korumalı işlemlerin neden önemli olduğunu öğrenin
- [Birleşik Adresler](/zcash-tech/unified-addresses): Birden fazla alıcı türü için tek bir adres
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys): Harcama kontrolünden vazgeçmeden işlem geçmişinizi paylaşın

## İlgili sayfalar

- [ZEC satın alma](/using-zcash/buying-zec): ZEC edinme yolları
- [Cüzdanlar](/using-zcash/wallets): Tüm Zcash cüzdanlarını özellik ve platforma göre karşılaştırın
- [İşlemler](/using-zcash/transactions): ZEC gizli şekilde nasıl gönderilir ve alınır
