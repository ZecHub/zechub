<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# MetaMask Zcash Snap Entegrasyon Rehberi

> MetaMask tarayıcı uzantısından ChainSafe'ın Zcash Snap ve WebZjs web cüzdanını kullanarak korumalı ZEC varlıklarını tutun ve gönderin.

## Kısaca

* ChainSafe Zcash Snap, masaüstünde (Chrome, Edge, Firefox) MetaMask için korumalı ZEC desteği ekler. Ayrı bir Zcash yazılımı gerekmez.
* Zcash anahtarlarınız, MetaMask kurtarma ifadenizden türetilir. Bu ifade artık hem ETH varlıklarınızı hem de ZEC varlıklarınızı korur.
* ZEC varlıklarınızı, MetaMask'ın kendi varlık listesinde değil, webzjs.red.dev adresindeki WebZjs cüzdanından yönetirsiniz.
* Hesabınız birleşik bir adres alır; böylece gönderenler size destekledikleri en gizli havuz üzerinden ödeme yapar.
* Takas yaparak (örneğin ETH'yi ZEC ile) veya ZEC varlıklarını bir borsadan korumalı adresinize çekerek cüzdanınıza para yatırabilirsiniz.
* Kurtarma: MetaMask ve Snap'ı yeniden yükleyin, ardından mevcut kurtarma ifadenizi içe aktarın.

## Temel Açıklama

MetaMask Snap, MetaMask'a yeni bir blokzincir öğreten, küçük ve yalıtılmış bir eklentidir. ChainSafe tarafından geliştirilen ve Hacken tarafından denetlenen Zcash Snap, MetaMask'ın mevcut kurtarma ifadenizden Zcash anahtarları türetmesini ve Zcash işlemlerini imzalamasını sağlar.

MetaMask kendi başına ZEC bakiyesi göstermez. Bunun yerine WebZjs web cüzdanı Snap'a bağlanır, lightwalletd sunucusu aracılığıyla Zcash ağıyla eşitlenir ve adreslerinizi ve bakiyenizi gösterir. Korumalı kanıtlar tarayıcınızda WebAssembly ile hesaplanır; bu nedenle gönderim işlemleri biraz zaman alabilir.

Aşağıdaki adımlarda Snap'ı yükleme, WebZjs'ı bağlama, cüzdana para yatırma, gönderme ve alma ile birleşik adresinizin bileşenlerini kontrol etme açıklanmaktadır.

## Tam Rehber

Adım adım açıklama ve görsel anlatım için bu [**YouTube rehberini**](https://www.youtube.com/watch?v=UJh9Ilkohdw) izleyin:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="MetaMask üzerinde ZEC nasıl kullanılır"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask artık **ChainSafe tarafından geliştirilen Zcash Snap** aracılığıyla **korumalı Zcash (ZEC)** desteği sunuyor; böylece gizli ZEC varlıklarını doğrudan tarayıcı cüzdanınızdan gönderip alabilir ve yönetebilirsiniz. **Hacken** tarafından denetlenen ve **resmî MetaMask Snaps Dizini**'nde listelenen bu çözüm için **ayrı Zcash yazılımı gerekmez**; yalnızca MetaMask ve Snap gerekir.

---

## **Ön Koşullar**


> [**MetaMask Uzantısı**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (yalnızca masaüstü) - Chrome, Edge veya Firefox.
> MetaMask hesabı - Kurtarma ifadenizi güvenli bir yerde saklayın; Snap bu ifadeden Zcash anahtarlarını türetir.  
> Kararlı İnternet Bağlantısı - Zcash ağıyla eşitlenmek için.  
> Fonlar - ZEC ile takas etmek için ETH veya bir borsadan alınmış ZEC.

> **İpucu:** MetaMask kurtarma ifadenizi koruyun; bu ifade hem ETH hem de ZEC varlıklarınızı kontrol eder.

---

## **1. Zcash Snap'ı yükleyin**

1. [**MetaMask Snaps Dizini**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)'ne gidin.  
2. [**“Zcash WebZjs Cüzdanı”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) veya [**“WebZjs Zcash Snap”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ifadesini arayın.  
3. **Yükle/MetaMask'a ekle**'ye tıklayın.
4. Şu izinleri onaylayın:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Ağ Eklemeniz Gerekmez**

MetaMask'a Zcash ağı eklemeniz gerekmez. MetaMask'ın **Ağ Ekle** formu yalnızca Ethereum tarzı (EVM) RPC uç noktalarını kabul eder ve her biri için Zincir kimliğini kontrol eder. Zcash bu özelliklerin ikisine de sahip değildir; bu nedenle Zcash sunucusu “Could not fetch chain ID. Is your RPC URL correct?” hatasıyla reddedilir. Snap ve WebZjs cüzdanı, Zcash'a kendi başlarına bağlanır.

WebZjs cüzdanı, [zec.rocks](https://zec.rocks) (@emersonian) tarafından işletilen, WebZjs uyumlu (gRPC-web) bir lightwalletd sunucusu olan `https://zjs.zec.rocks/mainnet` üzerinden Zcash'a ulaşır. Test ağı için `https://zjs.zec.rocks/testnet` kullanın. WebZjs web cüzdanını kendiniz çalıştırıyorsanız `LIGHTWALLETD_PROXY` olarak ayarlamanız gereken değer budur.

---

## **3. WebZjs Cüzdanına Bağlanın**

1. [webzjs.red.dev](https://webzjs.red.dev) adresini ziyaret edin. Bu, MetaMask Snaps Dizini'nde bu Snap için listelenen cüzdan sitesidir. Eski webzjs.chainsafe.dev sitesi, MetaMask'ın yüklemeyi reddettiği farklı bir Snap istiyor (“The snap is not on the allowlist”).  
2. **MetaMask Snap'ı bağla**'ya tıklayın.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Bağlantıyı onaylayın.  
4. Aşağıdakiler dâhil Zcash hesap özetinizi görüntüleyin:
   - Birleşik adresler ve şeffaf adres

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Eşitlemenin tamamlanmasını bekleyin.




---

## **4. Cüzdanınıza Para Yatırın**

> **ETH -> ZEC takası** - **LeoDex** gibi hizmetleri kullanın ve korumalı adresinize gönderin.  
> **Borsadan Çekim** - Satın aldığınız ZEC varlıklarını WebZjs korumalı adresinize çekin.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => **Tam gizlilik** için korumalı (z) adresleri kullanın.

---

## **5. ZEC Gönderin / Alın**

1. **WebZjs** içinde **Bakiyeyi Aktar**'a gidin.  
2. Şunları girin:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. MetaMask içinde işlemi onaylayın (işlemi imzalayın).  
5. Alınan fonlar, onaylandıktan sonra WebZjs içinde görünür.

---

## **6. Doğrulama / Sorun Giderme**

> Bakiyeleri güncel olarak görmek için **WebZjs**'ı kontrol edin (**MetaMask, ZEC'ı doğrudan listelemiyor**).  
> Sorun yaşarsanız:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Güvenlik İpucu:** Yalnızca MetaMask Snaps Dizini'ndeki **denetlenmiş Zcash WebZjs Cüzdanı Snap**'ı yükleyin; onaylamadan önce izinleri gözden geçirin.

---

## **7. Adres Bileşenlerini Kontrol Edin**

1. **Al** bölümüne gidin; Birleşik Adresiniz varsayılan olarak görüntülenir.  
2. Birleşik Adresi kopyalayıp [Zcash Blok Gezgini](https://mainnet.zcashexplorer.app/)'ni ziyaret edin.  
3. Birleşik Adresinizi arama çubuğuna yapıştırın.  
4. Artık Birleşik Adresin tüm bileşenlerini görebilirsiniz. Bunlar şunları içerir:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Ek Notlar**

> [**en son MetaMask sürümünü**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) kullanın; herkese açık sürüm Snaps desteği sunar.  
> Korumalı kanıtların hesaplanması zaman alabilir; WebAssembly hesaplamayı tarayıcıda yapar.  
> Kurtarma kolaydır: MetaMask ve Snap'ı yükleyin, ardından mevcut kurtarma ifadenizi içe aktarın.  
> Snap varsayılan olarak **korumalı ZEC** kullanır; şeffaf adresler **öncelikli değildir**.  
> İşlem onayları için [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) adresini kullanın.
