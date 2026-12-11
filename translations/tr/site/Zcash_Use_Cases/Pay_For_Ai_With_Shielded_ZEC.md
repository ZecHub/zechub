# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Korumalı ZEC ile AI Hizmetleri için Gizlice Ödeme Yapın

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Başlangıç - 10 dakika
</span>


NanoGPT, korumalı ZEC ödemelerini doğrudan, hesap veya e-posta gerektirmeden kabul eder; CrossPay ise ZEC hiç kabul etmeyen hizmetlere ödeme yapmanızı sağlar. Bu rehber, her iki yolu ve her birinin zincir üstünde neleri açığa çıkardığını ele alır.

AI için kartla ödeme yapmak, yazdığınız her istemi yasal kimliğinizle ilişkilendirir ve ödeme işlemcisi de bunu görür. Korumalı ZEC üzerinden ödeme yapmak bunu önler. Bu seçenek, AI aboneliğinin adıyla ilişkilendirilmesini istemeyenler, kurumsal kart olmadan çıkarım hizmetleri için ödeme yapan geliştiriciler ve AI hizmetlerine kartla ödeme yapamayan ülkelerde yaşayanlar içindir.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Neden Zcash?

Korumalı bir ödeme, göndereni, alıcıyı ve tutarı gizler. Hizmete ödeme ulaşır; Zincir'i izleyen hiç kimse kimin ödeme yaptığını veya ne kadar ödediğini öğrenemez.

Bu yalnızca korumalı fonlardan **ödeme yaptığınızda** geçerlidir. Bu sayfa, hangi durumlarda geçerli olduğunu ve olmadığını açıkça belirtir.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Gerekenler

- **Korumalı** bakiyede ZEC
- Birleşik adrese gönderim yapabilen bir cüzdan. Bu anlatımda tarayıcı uzantısı olan **Noir Wallet** kullanılıyor; böylece tüm işlemler tek pencerede gerçekleşiyor. Zkool ve Zodl de aynı şekilde çalışır
- Takip etmek için yaklaşık 1 $

> **Bir borsadan mı geliyorsunuz?** Binance dahil çoğu borsa, ZEC yalnızca **şeffaf** adreslere çekmenize izin verir ve hedef olarak `u1...` adresini kabul etmez. Önce kendi şeffaf adresinize çekin, cüzdanınızda korumalı hâle getirin, ardından korumalı bakiyeden ödeme yapın.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 1. Yol: Doğrudan NanoGPT ile ödeme yapın

[NanoGPT](https://nano-gpt.com/), GPT, Claude, Gemini ve görsel modeller dahil 200'den fazla model sunar ve ZEC ödemelerini yerel olarak kabul eder.

### 1. Adım: Açın. Kaydolmanız gerekmez

nano-gpt.com adresine gidin ve kullanmaya başlayın. Her oturum varsayılan olarak anonimdir ve uygulama bunu kendisi de belirtir: *“NanoGPT kullanırken gizliliğiniz zaten korunuyor.”* Hesap oluşturmanız veya e-posta vermeniz gerekmez.

### 2. Adım: Önce bir oturum açma token'ı kaydedin

Para yatırmadan önce **Settings** bölümünü açın ve bir oturum açma token'ı oluşturup güvenli bir yere kaydedin.

> **Bu adım paranızı korur.** Anonim bakiye, tarayıcınızın yerel verilerinde tutulur. Kaydedilmiş bir token olmadan çerezlerinizi temizlerseniz bakiyeniz kaybolur ve kurtarmak için kullanabileceğiniz bir hesap olmaz. Bunu para yatırmadan önce yapın, sonra değil.

### 3. Adım: Bakiye ekleyin

**Balance** bölümünü açın, **Custom** seçeneğini belirleyin ve bir tutar girin. En düşük tutar **0,10 $**, en yüksek tutar 5.000 $'dır. NanoGPT, bu tutarla neler alabileceğinizi gösterir: 1 $ ile yaklaşık 12 GPT 5.5 istemi veya 18 görsel.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 4. Adım: Zcash seçin

**Digital currencies** seçeneğini, ardından listeden **Zcash** seçin.

Seçtiğiniz tutar için bir QR kodu, ödeme adresi ve ZEC cinsinden **en düşük transfer tutarı** gösterilir. Bu tutar, sayfa yüklendiği andaki kura göre belirlenir.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 5. Adım: Cüzdanınızdan gönderin

Adresi cüzdanınıza kopyalayın, tutarı girin ve gönderin. Ağ ücreti yaklaşık **0,00015 ZEC** olur.

> **En düşük tutarın biraz üzerinde gönderin.** Fiyat sayfa yüklendiğinde belirlenir ve ZEC, işleminiz onaylanmadan önce değişebilir. Testte tam en düşük tutarı göndermek 1,00 $ yerine **0,99 $** bakiye sağladı. Aynı nominal 1 $ tutar için biraz fazlasını göndermek 1,17 $ bakiye sağladı; çünkü NanoGPT gönderdiğiniz gerçek tutarı bakiyenize ekler.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 6. Adım: Yaklaşık 30 saniye bekleyin

Cüzdanınızda işlem önce beklemede, ardından onaylanıyor olarak görünür. NanoGPT bakiyeyi **ilk onayda** ekler; bu nedenle üçünün de tamamlanmasını beklemeniz gerekmez.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Bakiye görünür ve hemen harcayabilirsiniz.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 2. Yol: ZEC kabul etmeyen hizmetler

Çoğu AI hizmeti ZEC kabul etmez. **Venice.ai** ve **OpenRouter** bunun yerine USDC kabul eder; OpenRouter ise ödeme sırasında hangi Zincir'in kullanılacağını seçmenizi sağlar.

Bu hizmetler için [Zodl](/zcash-organizations/zodl) içinde **CrossPay** kullanın. Korumalı ZEC harcarsınız ve alıcı, istediği varlıkla ödeme alır. Ödeme NEAR Intents üzerinden yönlendirilir; merkezi bir borsa veya KYC gerekmez.

1. Hizmetin ödeme adresini, beklediği varlığı ve Zincir'i öğrenin; örneğin Base üzerinde USDC
2. Zodl uygulamasını açın ve **CrossPay** seçin
3. Adresi girin, hizmetin istediği varlığı seçin ve tutarı girin
4. Korumalı bakiyenizden gönderin

ZEC korumalı havuzdan çıkar. Hizmet, olağan bir USDC ödemesinin ulaştığını görür ve ödemenin ZEC olarak başladığını hiçbir zaman öğrenmez.

> Takas adımı hedef Zincir'de görünür; bu nedenle USDC ödemesi de diğer tüm USDC ödemeleri gibi herkese açıktır. Gizli kalan, Zcash tarafı ve iki taraf arasındaki bağlantıdır.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Her adımda neler açığa çıkar?

Çoğu rehberin atladığı bölüm burasıdır.

| Ne olur | Hizmet ne öğrenir | Zincir üstünde ne görünür |
|---|---|---|
| Göz atma ve istem gönderme | Hiçbir şey. Hesap yok, e-posta yok | Hiçbir şey |
| Bir para yatırma adresi verilir | Hiçbir şey | Hiçbir şey |
| **Sapling üzerinden** ödeme yaparsınız | Kullandığınız para yatırma adresi | Hiçbir şey. Korumalı havuzdan korumalı havuza |
| **Ironwood üzerinden** ödeme yaparsınız | Aynı | **Tutar ve blok yüksekliği** |
| **Şeffaf bir adresten** ödeme yaparsınız | Aynı | Tutar ve t-adresiniz |
| Yukarıdakilerden herhangi biri | Tor veya VPN kullanmıyorsanız IP adresiniz | Uygulanamaz |

### Havuz neden önemlidir?

NanoGPT için verilen para yatırma adresi birleşik bir adrestir. Ağustos 2026'da verilen bir adresin çözümlenmesi, tam olarak iki alıcı olduğunu gösterir: **Sapling** ve **Orchard**.

[Ironwood](/zcash-tech/ironwood) yükseltmesi 28 Temmuz 2026'da etkinleştiğinden beri Orchard yalnızca harcama için kullanılabiliyor ve artık bu havuza yeni değer giremiyor. Böylece **Sapling, ödemenin gerçekten ulaşabileceği tek alıcı** oluyor.

Dolayısıyla ZEC zaten Sapling içindeyse ödeme, Sapling için Sapling olur ve hiçbir bilgi herkese açılmaz. Ancak Ironwood havuzuna geçtiyseniz ödeme, değeri bir havuz sınırından geçirir ve [turnike](/zcash-tech/the-turnstile) gönderen ile alıcı gizli kalsa da tutarı ve blok yüksekliğini yayımlar.

Ekranlar her iki durumda da aynı görünür. Ödemeler için küçük bir Sapling bakiyesi tutmak en kolay çözümdür.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Kaçınılması gereken yaygın hatalar

- Oturum açma token'ı kaydetmeden para yatırıp ardından çerezleri temizlemek
- En düşük transfer tutarını tam gönderip bir sent eksik bakiye almak
- Bir borsadan doğrudan `u1...` adresine çekim yapmaya çalışmak
- Hangi havuzdan harcadığınızı kontrol etmeden ödemenin gizli olduğunu varsaymak
- Amaç kimliğinizin belirlenmesini önlemek olduğu hâlde normal bağlantı üzerinden ödeme yapmak

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> İlgili içerikler

- [Ironwood](/zcash-tech/ironwood) - fonlarınızın bulunduğu havuzun neden değiştiği
- [Turnike](/zcash-tech/the-turnstile) - değer havuzlar arasında geçerken nelerin herkese açık hâle geldiği
- [Cüzdanlar](/using-zcash/wallets) - hangi cüzdanların bakımının sürdürüldüğü
- [ZODL](/zcash-organizations/zodl) - CrossPay arkasındaki cüzdan

<br/>

## Sonraki Adım

- [Kimliğinizi Bağlamadan Para Gönderin](/zcash-use-cases/send-money-without-linking-identity)

<br/>
