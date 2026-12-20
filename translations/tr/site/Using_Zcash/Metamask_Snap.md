# MetaMask Zcash Snap Entegrasyon Rehberi

MetaMask içinden özel, korumalı (shielded) ZEC kullanın. ChainSafe tarafından geliştirilen, Hacken tarafından denetlenen ve resmî MetaMask Snaps Dizini’nde listelenen Zcash Snap, mevcut cüzdanınıza (wallet) Zcash hesapları ekler. Ayrı bir Zcash yazılımına ihtiyacınız yoktur.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Metamask'te ZEC nasıl kullanılır"></iframe>
</div>

## Başlamadan önce

- **Masaüstünde MetaMask.** Chrome, Edge veya Firefox uzantısının, Snaps desteği için [en son sürüm](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) olması gerekir.
- **Yedeklenmiş bir kurtarma ifadesi (recovery phrase).** Snap, MetaMask hesabınızdan Zcash anahtarlarınızı türetir.
- **İstikrarlı bir bağlantı.** Cüzdanın Zcash ağıyla eşitlenmesi gerekir.
- **Fonlar.** ZEC almak için takas (swap) edebileceğiniz ETH veya bir borsadan çekilmiş ZEC.

> **Kurtarma ifadenizi koruyun.** Bu ifade hem ETH’nizi hem de ZEC varlığınızı kontrol eder.

## 1. Zcash Snap’i yükleyin

1. [MetaMask Snaps Dizini](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)’ni açın.
2. ChainSafe tarafından yayımlanan **Zcash Shielded Wallet** (ayrıca **WebZjs Zcash Snap** olarak da listelenir) seçeneğini bulun.
3. **MetaMask’e ekle** seçeneğine tıklayın.
4. İzinleri inceleyip onaylayın: **Zcash hesaplarını yönetme** ve **cihazınızda veri depolama**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Ağı ekleyin (isteğe bağlı)

Ağ eklemek isteğe bağlıdır. Bu işlem, MetaMask ağ ayrıntılarını ve gezgin bağlantılarını sağlar. MetaMask içinde **Ağ ekle** seçeneğini belirleyin ve aşağıdaki değerleri girin.

**BNB Smart Zinciri**

| Alan | Değer |
| --- | --- |
| Ad | BNB Smart Zinciri |
| RPC URL’si | `https://bsc-dataseed.binance.org` |
| Zincir Kimliği | 56 |
| Sembol | BNB |
| Blok gezgini | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Alan | Değer |
| --- | --- |
| Ad | Zcash Mainnet |
| RPC URL’si | `https://zjs.zec.rocks` |
| Sembol | ZEC |

`https://zjs.zec.rocks`, zec.rocks (@emersonian) tarafından işletilen, WebZjs uyumlu (gRPC-web) bir lightwalletd sunucusudur. Testnet için `https://zjs.zec.rocks/testnet` kullanın. WebZjs web cüzdanını kendiniz barındırıyorsanız bu değeri `LIGHTWALLETD_PROXY` olarak ayarlayın.

## 3. WebZjs cüzdanına bağlanın

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) adresine gidin.
2. **MetaMask Snap’i bağla** seçeneğine tıklayın.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask içindeki bağlantıyı onaylayın.
4. Birleşik Adres (Unified Address) ve şeffaf (transparent) adresinizi gösteren hesap özetinizi inceleyin.
5. Cüzdanı kullanmadan önce eşitlemenin tamamlanmasını bekleyin.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Cüzdanınıza fon ekleyin

- **ETH’yi ZEC ile takas edin.** LeoDex gibi bir hizmet kullanın ve ZEC varlığını korumalı adresinize gönderin.
- **Bir borsadan çekim yapın.** Satın aldığınız ZEC varlığını WebZjs korumalı adresinize gönderin.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Korumalı kalın.** Tam gizlilik (privacy) için korumalı adresinizi kullanın.

## 5. ZEC gönderin ve alın

1. WebZjs içinde **Bakiyeyi aktar** seçeneğini açın.
2. **Alıcının korumalı adresini** ve **tutarı** girin.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask içinde imzalayarak işlemi (transaction) onaylayın.

Alınan fonlar, işlem onaylandıktan sonra WebZjs içinde görünür.

## 6. Doğrulama ve sorun giderme

MetaMask, ZEC varlığını doğrudan listelemez; bu nedenle güncel bakiyenizi görmek için **WebZjs** bölümünü kontrol edin. Bir sorunla karşılaşırsanız:

- Resmî ChainSafe Snap’i yüklediğinizi doğrulayın.
- Ağ ayarlarınızın doğru olduğunu kontrol edin.
- Adres biçiminin doğru olduğunu kontrol edin.
- Gerekirse **Snap’i bağla** seçeneğini kullanarak yeniden bağlanın.

> **Güvenlik ipucu.** Yalnızca denetlenmiş ChainSafe Snap’i yükleyin ve izinlerini onaylamadan önce inceleyin.

## 7. Adres bileşenlerinizi kontrol edin

1. **Al** bölümünü açın. Birleşik Adresiniz varsayılan olarak gösterilir.
2. Adresi kopyalayıp [ZecBlock](https://zecblock.com) arama çubuğuna yapıştırın.
3. Gezgin, Birleşik Adresin tüm bileşenlerini listeler: **Orchard**, **Sapling** ve **Şeffaf** adresler.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Bilmenizde fayda var

- Korumalı kanıtların (proof) oluşturulması biraz zaman alabilir. WebAssembly hesaplamayı tarayıcınızda yapar.
- Kurtarma işlemi kolaydır: MetaMask ve Snap’i yükleyin, ardından mevcut kurtarma ifadenizi içe aktarın.
- Snap varsayılan olarak korumalı ZEC kullanır. Şeffaf adreslere odaklanmaz.
- İşlemleri onaylamak için [zecblock.com](https://zecblock.com) adresini kullanın.
