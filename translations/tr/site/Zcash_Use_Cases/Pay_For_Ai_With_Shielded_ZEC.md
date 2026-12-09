# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Korumalı (shielded) ZEC ile yapay zekâ hizmetleri için gizlice ödeme yapın

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Başlangıç - 10 dk
</span>


NanoGPT, korumalı ZEC ödemelerini doğrudan, hesap ve e-posta gerektirmeden kabul eder; CrossPay ise ZEC'ı hiç kabul etmeyen hizmetler için ödeme yapmanızı sağlar. Bu rehberde her iki yöntemi ve her birinin Zincir üstünde neleri açığa çıkardığını ele alıyoruz.

Yapay zekâ hizmetleri için kartla ödeme yapmak, yazdığınız her istemi yasal kimliğinize bağlar; ödeme işlemcisi de bunu görür. Korumalı ZEC ile ödeme yapmak bunu önler. Bu yöntem, yapay zekâ aboneliğinin adına bağlanmasını istemeyenler, kurumsal kart kullanmadan çıkarım hizmetleri için ödeme yapan geliştiriciler ve yapay zekâ hizmetlerine kartla ödeme yapılamayan ülkelerde yaşayanlar içindir.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Neden Zcash?

Korumalı bir ödeme, göndereni, alıcıyı ve tutarı gizler. Hizmet ödemeyi alır; Zincir'i izleyen hiç kimse kimin ne kadar ödediğini öğrenemez.

Bu yalnızca ödemeyi korumalı fonlardan **yaparsanız** geçerlidir. Bu sayfada hangi durumlarda geçerli olduğunu, hangi durumlarda olmadığını açıkça belirtiyoruz.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Gerekenler

- **Korumalı** bakiyede ZEC
- Birleşik adrese gönderim yapabilen bir cüzdan (wallet). Bu anlatımda tüm adımları tek pencerede tamamlamak için tarayıcı uzantısı olan **Noir Wallet** kullanılıyor. Zkool ve Zodl de aynı şekilde çalışır
- Adımları izlemek için yaklaşık 1 $

> **Bir borsadan mı geliyorsunuz?** Binance dâhil çoğu borsa, ZEC'ı yalnızca **şeffaf (transparent)** adreslere çekmenize izin verir ve hedef olarak bir `u1...` adresini kabul etmez. Önce kendi şeffaf adresinize çekin, ardından cüzdanınızda korumalı hâle getirin ve korumalı bakiyeden ödeme yapın.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Yöntem 1: Doğrudan NanoGPT ile ödeme yapın

[NanoGPT](https://nano-gpt.com/), GPT, Claude, Gemini ve görsel modeller dâhil 200'den fazla model sunar ve ZEC ödemelerini doğrudan kabul eder.

### Adım 1: Açın. Kayıt olmanız gerekmez

nano-gpt.com adresine gidin ve kullanmaya başlayın. Her oturum varsayılan olarak anonimdir ve uygulama bunu açıkça belirtiyor: *"NanoGPT hizmetini zaten gizlilik içinde kullanıyorsunuz."* Oluşturmanız gereken bir hesap veya vermeniz gereken bir e-posta adresi yoktur.

### Adım 2: Önce bir oturum açma tokenı kaydedin

Para yatırmadan önce **Settings** bölümünü açın ve bir oturum açma tokenı oluşturun; ardından bunu güvenli bir yerde saklayın.

> **Bu adım paranızı korur.** Anonim bakiye, tarayıcınızın yerel verilerinde tutulur. Kaydettiğiniz bir token olmadan çerezlerinizi temizlerseniz, bakiyeniz de kaybolur ve kurtarmak için kullanabileceğiniz bir hesap olmaz. Bunu para yatırdıktan sonra değil, önce yapın.

### Adım 3: Bakiye ekleyin

**Balance** bölümünü açın, **Custom** seçeneğini belirleyin ve bir tutar girin. Minimum tutar **$0.10**, maksimum tutar ise $5,000'dır. NanoGPT, bu tutarla neler alabileceğinizi gösterir: 1 $ ile yaklaşık 12 GPT 5.5 istemi veya 18 görsel.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Adım 4: Zcash seçin

**Digital currencies** seçeneğini, ardından listeden **Zcash** seçin.

Seçtiğiniz tutar için bir QR kodu, bir ödeme adresi ve ZEC cinsinden **minimum transfer tutarı** gösterilir. Bu tutar, sayfanın yüklendiği andaki kura göre belirlenir.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Adım 5: Cüzdanınızdan gönderin

Adresi cüzdanınıza kopyalayın, tutarı girin ve gönderin. Ağ ücreti yaklaşık **0.00015 ZEC**'tır.

> **Minimum tutarın biraz üzerinde gönderin.** Kur sayfa yüklendiğinde belirlenir ve işleminiz onaylanmadan önce ZEC değişebilir. Test sırasında tam minimum tutarı göndermek, 1,00 $ yerine **0,99 $** bakiye sağladı. Aynı nominal 1 $ tutarı için biraz daha fazla göndermek 1,17 $ bakiye sağladı; çünkü NanoGPT gönderdiğiniz tutarın tamamını hesaba ekler.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Adım 6: Yaklaşık 30 saniye bekleyin

Cüzdanınız önce işlemi beklemede, ardından onaylanıyor olarak gösterir. NanoGPT bakiyeyi **ilk onayda** ekler, bu nedenle üçünün de tamamlanmasını beklemeniz gerekmez.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Bakiye görünür ve hemen harcayabilirsiniz.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Yöntem 2: ZEC kabul etmeyen hizmetler

Çoğu yapay zekâ hizmeti ZEC kabul etmez. **Venice.ai** ve **OpenRouter** bunun yerine USDC kabul eder; OpenRouter ise ödemenin hangi Zincir'de sonuçlanacağını seçmenize olanak tanır.

Bu hizmetler için [Zodl](/zcash-organizations/zodl) içinde **CrossPay** kullanın. Korumalı ZEC harcarsınız ve alıcı, istediği varlıkla ödeme alır. Ödeme, merkezi bir borsa kullanılmadan ve KYC gerektirmeden NEAR Intents üzerinden yönlendirilir.

1. Hizmetin ödeme adresini, istediği varlığı ve Zincir'i öğrenin; örneğin Base üzerinde USDC
2. Zodl uygulamasını açın ve **CrossPay** seçeneğini belirleyin
3. Adresi girin, hizmetin istediği varlığı seçin ve tutarı girin
4. Korumalı bakiyenizden gönderin

ZEC korumalı havuzdan (pool) çıkar. Hizmet, sıradan bir USDC ödemesinin geldiğini görür ve ödemenin ZEC olarak başladığını hiçbir zaman öğrenmez.

> Takas adımı hedef Zincir'de görünür olduğundan, USDC ödemesi de diğer tüm USDC ödemeleri kadar herkese açıktır. Gizli kalan, Zcash tarafı ve bu iki ödeme arasındaki bağlantıdır.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Her adımda neler açığa çıkar?

Çoğu rehberin atladığı kısım burasıdır.

| Ne olur? | Hizmet ne öğrenir? | Zincir üstünde ne olur? |
|---|---|---|
| Göz atma ve istem gönderme | Hiçbir şey. Hesap yok, e-posta yok | Hiçbir şey |
| Bir ödeme adresi verilir | Hiçbir şey | Hiçbir şey |
| **Sapling'dan** ödeme yaparsınız | Kullandığınız ödeme adresini | Hiçbir şey. Korumalı havuzdan korumalı havuza |
| **Ironwood'dan** ödeme yaparsınız | Aynı | **Tutar ve blok yüksekliği** |
| **Şeffaf bir adresten** ödeme yaparsınız | Aynı | Tutar ve t-adresiniz |
| Yukarıdakilerden herhangi biri | Tor veya VPN kullanmadığınız sürece IP adresinizi | Geçerli değil |

### Havuz neden önemlidir?

NanoGPT'nin ödeme adresi birleşik bir adrestir. Ağustos 2026'da oluşturulan bir adres çözümlendiğinde tam olarak iki alıcı görünür: **Sapling** ve **Orchard**.

[Ironwood](/zcash-tech/ironwood) yükseltmesi 28 Temmuz 2026'da etkinleştiğinden beri Orchard yalnızca harcama için kullanılabiliyor ve buraya yeni değer giremiyor. Bu nedenle **Sapling, ödemenin gerçekten ulaşabileceği tek alıcıdır**.

Dolayısıyla ZEC zaten Sapling içindeyse, ödeme Sapling adresine Sapling yapılır ve hiçbir bilgi kamuya açık olmaz. Ancak Ironwood havuzuna geçtiyseniz, ödeme değeri bir havuz sınırının ötesine taşır ve [turnike](/zcash-tech/the-turnstile), gönderen ve alıcı gizli kalsa bile tutarı ve blok yüksekliğini yayımlar.

Ekranlar her iki durumda da aynı görünür. Ödemeler için küçük bir Sapling bakiyesi tutmak en kolay çözümdür.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kaçınılması gereken yaygın hatalar

- Oturum açma tokenını kaydetmeden para yatırıp ardından çerezleri temizlemek
- Tam minimum transfer tutarını gönderip bir sent eksik bakiye almak
- Bir borsadan doğrudan `u1...` adresine çekim yapmaya çalışmak
- Hangi havuzdan harcama yaptığınızı kontrol etmeden ödemenin gizli olduğunu varsaymak
- Amaç kimliğinizin belirlenmesini önlemek olduğu hâlde normal bir bağlantı üzerinden ödeme yapmak

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> İlgili içerikler

- [Ironwood](/zcash-tech/ironwood) - fonlarınızın bulunduğu havuzun neden değiştiği
- [Turnike](/zcash-tech/the-turnstile) - değer havuzlar arasında geçerken nelerin kamuya açık hâle geldiği
- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların bakımının yapıldığı
- [ZODL](/zcash-organizations/zodl) - CrossPay arkasındaki cüzdan

<br/>

## Sonraki adım

- [Kimliği Bağlantılandırmadan Para Gönderin](/zcash-use-cases/send-money-without-linking-identity)

<br/>
