# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Korumalı ZEC ile yapay zekâ hizmetlerine gizlice ödeme yapın

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Başlangıç - 10 dakika
</span>


NanoGPT, hesap veya e-posta gerektirmeden doğrudan korumalı ZEC kabul eder ve CrossPay, ZEC hiç kabul etmeyen hizmetlere ödeme yapmanızı sağlar. Bu rehber her iki yolu ve her birinin zincir üstünde hangi bilgileri açığa çıkardığını ele alır.

Yapay zekâ hizmetlerine kartla ödeme yapmak, yazdığınız her istemi yasal kimliğinize bağlar ve ödeme işlemcisi de bunu görür. Korumalı ZEC ile ödeme yapmak bunu önler. Bu yöntem, yapay zekâ aboneliğinin adına bağlanmasını istemeyenler, kurumsal kart olmadan çıkarım ücretlerini ödeyen geliştiriciler ve yapay zekâ hizmetlerine kart ödemelerinin başarısız olduğu ülkelerde yaşayan kişiler içindir.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Neden Zcash?

Korumalı bir ödeme göndericiyi, alıcıyı ve tutarı gizler. Hizmetin ödemesi yapılır ve Zincir’i izleyen hiç kimse kimin ne kadar ödediğini öğrenemez.

Bu, yalnızca korumalı fonlardan **ödeme yaptığınızda** geçerlidir. Bu sayfada bunun hangi durumlarda geçerli olduğu, hangi durumlarda olmadığı açıklanır.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Gerekenler

- **Korumalı** bakiyede ZEC
- Birleşik adrese gönderim yapabilen bir cüzdan. Bu anlatımda, tüm işlemler tek pencerede kalsın diye tarayıcı uzantısı olan **Noir Wallet** kullanılıyor. Zkool ve Zodl de aynı şekilde çalışır
- Adımları izlemek için yaklaşık 1 $

> **Bir borsadan mı geliyorsunuz?** Binance dahil çoğu borsa, ZEC yalnızca **şeffaf** adreslere çekmenize izin verir ve hedef olarak `u1...` adresini kabul etmez. Önce kendi şeffaf adresinize çekin, cüzdanınızda korumalı hâle getirin, ardından korumalı bakiyeden ödeme yapın.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Yol 1: Doğrudan NanoGPT ile ödeme yapın

[NanoGPT](https://nano-gpt.com/), GPT, Claude, Gemini ve görüntü modelleri dahil 200'den fazla model sunar ve yerel olarak ZEC kabul eder.

### 1. Adım: Açın. Kaydolmanız gerekmez

nano-gpt.com adresine gidip kullanmaya başlayın. Her oturum varsayılan olarak anonimdir ve uygulama bunu kendisi de belirtir: *“Zaten NanoGPT hizmetini gizlice kullanıyorsunuz.”* Hesap oluşturmanız veya e-posta vermeniz gerekmez.

### 2. Adım: Önce bir oturum açma tokenı kaydedin

Para yatırmadan önce **Ayarlar**'ı açın, bir oturum açma tokenı oluşturun ve güvenli bir yere kaydedin.

> **Bu adım paranızı korur.** Anonim bakiye, tarayıcınızın yerel verilerinde tutulur. Kaydedilmiş bir token olmadan çerezlerinizi silerseniz bakiyeniz kaybolur ve geri almak için kullanabileceğiniz bir hesap olmaz. Bunu para yatırdıktan sonra değil, önce yapın.

### 3. Adım: Bakiye ekleyin

**Bakiye**'yi açın, **Özel**'i seçin ve bir tutar girin. Minimum tutar **0,10 $**, maksimum tutar 5.000 $'dır. NanoGPT, bunun ne kadar kullanıma karşılık geldiğini gösterir: 1 $ ile yaklaşık 12 GPT 5.5 istemi veya 18 görüntü.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 4. Adım: Zcash seçin

**Dijital para birimleri**'ni, ardından listeden **Zcash**'ı seçin.

Seçtiğiniz tutar için bir QR kodu, ödeme adresi ve ZEC cinsinden **minimum transfer** tutarı görüntülenir. Bu tutar, sayfa yüklendiği anda belirlenen kura göre hesaplanır.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 5. Adım: Cüzdanınızdan gönderin

Adresi cüzdanınıza kopyalayın, tutarı girin ve gönderin. Test sırasında ağ ücreti **0,00015 ZEC** idi (eski 5.000 zatoshi tutarı üzerinden 3 mantıksal işlem). [ZIP 2009](https://zips.z.cash/zip-2009)'u izleyen bir cüzdan, 3.590.000. bloktan beri yürürlükte olan kurala göre aynı ödeme için 0,00003 ZEC ücret alır.

> **Minimum tutardan biraz fazla gönderin.** Fiyat teklifi sayfa yüklendiğinde hesaplanır ve işleminiz onaylanana kadar ZEC değişebilir. Testte tam minimum tutarı göndermek, 1,00 $ yerine **0,99 $** bakiye sağladı. Biraz fazla göndermek, nominal tutar yine 1 $ iken 1,17 $ bakiye sağladı; çünkü NanoGPT gönderdiğiniz gerçek tutarı bakiyenize ekler.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 6. Adım: Yaklaşık 30 saniye bekleyin

Cüzdanınız işlemi önce beklemede, ardından onaylanıyor olarak gösterir. NanoGPT bakiyeyi **ilk onayda** ekler; bu yüzden üç onayın tamamını beklemeniz gerekmez.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Bakiye görünür ve hemen harcayabilirsiniz.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Yol 2: ZEC kabul etmeyen hizmetler

Çoğu yapay zekâ hizmeti ZEC kabul etmez. **Venice.ai** ve **OpenRouter** bunun yerine USDC kabul eder; OpenRouter, ödemenin hangi Zincir’de sonuçlanacağını seçmenizi sağlar.

Bu hizmetler için [Zodl](/zcash-organizations/zodl) içinde **CrossPay** kullanın. Korumalı ZEC harcarsınız ve alıcı istediği varlıkla ödeme alır; işlem merkezi bir borsadan ve KYC olmadan NEAR Intents üzerinden yönlendirilir.

1. Hizmetin ödeme adresini, beklediği varlığı ve Zincir’i öğrenin; örneğin Base üzerinde USDC
2. Zodl'i açıp **CrossPay**'i seçin
3. Adresi girin, hizmetin istediği varlığı seçin ve tutarı girin
4. Korumalı bakiyenizden gönderin

ZEC korumalı havuzdan çıkar. Hizmet, sıradan bir USDC ödemesinin geldiğini görür ve bunun başlangıçta ZEC olduğunu hiçbir zaman öğrenmez.

> Takas adımı hedef Zincir’de görünür; bu nedenle USDC ödemesi de diğer tüm USDC ödemeleri kadar herkese açıktır. Gizli kalan, Zcash tarafı ve ikisi arasındaki bağlantıdır.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Her adımda neler açığa çıkar

Çoğu rehberin atladığı kısım burasıdır.

| Ne olur | Hizmet ne öğrenir | Zincir üstünde ne görünür |
|---|---|---|
| Göz atma ve istem gönderme | Hiçbir şey. Hesap yok, e-posta yok | Hiçbir şey |
| Para yatırma adresi verilir | Hiçbir şey | Hiçbir şey |
| **Sapling üzerinden** ödeme yaparsınız | Kullandığınız para yatırma adresi | Hiçbir şey. Korumalı havuzdan korumalı havuza |
| **Ironwood üzerinden** ödeme yaparsınız | Aynı | **Tutar ve blok yüksekliği** |
| **Şeffaf bir adresten** ödeme yaparsınız | Aynı | Tutar ve t-adresiniz |
| Yukarıdakilerden herhangi biri | Tor veya VPN kullanmıyorsanız IP adresiniz | Uygulanamaz |

### Havuz neden önemli

NanoGPT'ın para yatırma adresi birleşik bir adrestir. Ağustos 2026'da verilen adreslerden birinin çözümlenmesi, tam olarak iki alıcıyı gösterir: **Sapling** ve **Orchard**.

[Ironwood](/zcash-tech/ironwood) yükseltmesi 28 Temmuz 2026'da etkinleştirildiğinden beri Orchard yalnızca harcama içindir ve buraya artık yeni değer giremez. Dolayısıyla **ödemenin gerçekten ulaşabileceği tek alıcı Sapling olur**.

Yani ZEC zaten Sapling havuzundaysa ödeme, Sapling havuzuna Sapling gerçekleşir ve bununla ilgili hiçbir bilgi herkese açık olmaz. Ancak Ironwood havuzuna geçtiyseniz ödeme, değeri havuz sınırının ötesine taşır ve [turnike](/zcash-tech/the-turnstile), gönderici ve alıcı gizli kalmasına rağmen tutarı ve blok yüksekliğini yayımlar.

Ekranlar her iki durumda da aynı görünür. Ödemeler için küçük bir Sapling bakiyesi tutmak en kolay çözümdür.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kaçınılması gereken yaygın hatalar

- Oturum açma tokenı kaydetmeden para yatırıp sonra çerezleri silmek
- Tam minimum transfer tutarını gönderip bir kuruş eksik bakiye almak
- Bir borsadan doğrudan `u1...` adresine çekmeye çalışmak
- Hangi havuzdan harcama yaptığınızı kontrol etmeden ödemenin gizli olduğunu varsaymak
- Amaç kimliğinizin belirlenmesini önlemekken normal bir bağlantı üzerinden ödeme yapmak

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> İlgili içerikler

- [Ironwood](/zcash-tech/ironwood) - fonlarınızın bulunduğu havuzun neden değiştiği
- [Turnike](/zcash-tech/the-turnstile) - değer havuzlar arasında geçerken nelerin herkese açık hâle geldiği
- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların sürdürüldüğü
- [ZODL](/zcash-organizations/zodl) - CrossPay arkasındaki cüzdan

<br/>

## Sonraki adım

- [Kimliği Bağlamadan Para Gönderin](/zcash-use-cases/send-money-without-linking-identity)

<br/>
