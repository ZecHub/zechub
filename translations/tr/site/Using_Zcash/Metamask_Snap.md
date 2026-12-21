# MetaMask Zcash Snap Entegrasyon Rehberi

MetaMask içinden özel, korumalı ZEC kullanın. ChainSafe tarafından geliştirilen, Hacken tarafından denetlenen ve resmi MetaMask Snaps Directory'de listelenen Zcash Snap, mevcut cüzdanınıza Zcash hesapları ekler. Ayrı bir Zcash yazılımına ihtiyacınız yoktur.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on MetaMask"></iframe>
</div>

## Başlamadan önce

- **Masaüstünde MetaMask.** Snaps desteği için Chrome, Edge veya Firefox uzantısının [en son sürümünü](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) kullanın.
- **Yedeklenmiş bir kurtarma ifadesi.** Snap, MetaMask hesabınızdan Zcash anahtarlarınızı türetir.
- **Kararlı bir bağlantı.** Cüzdanın Zcash ağıyla eşitlenmesi gerekir.
- **Fonlar.** ZEC takas etmek için ETH veya bir borsadan çekilmiş ZEC.

> **Kurtarma ifadenizi koruyun.** Hem ETH'nizi hem de ZEC varlıklarınızı kontrol eder.

## 1. Zcash Snap yükleyin

1. [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/) sayfasını açın.
2. ChainSafe tarafından yayımlanan **Zcash Shielded Wallet** (ayrıca **WebZjs Zcash Snap** adıyla da listelenir) uygulamasını bulun.
3. **MetaMask'a ekle** seçeneğine tıklayın.
4. İzinleri inceleyip onaylayın: **Zcash hesaplarını yönetme** ve **verileri cihazınızda saklama**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Ağı ekleyin (isteğe bağlı)

Ağ eklemek isteğe bağlıdır. MetaMask ağ ayrıntılarını ve blok gezgini bağlantılarını sağlar. MetaMask içinde **Ağ ekle** seçeneğini belirleyin ve aşağıdaki değerleri girin.

**BNB Smart Chain**

| Field | Value |
| --- | --- |
| Name | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| Chain ID | 56 |
| Symbol | BNB |
| Block explorer | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Field | Value |
| --- | --- |
| Name | Zcash Mainnet |
| RPC URL | `https://zjs.zec.rocks` |
| Symbol | ZEC |

`https://zjs.zec.rocks`, zec.rocks (@emersonian) tarafından çalıştırılan, WebZjs uyumlu (gRPC-web) bir lightwalletd sunucusudur. Testnet için `https://zjs.zec.rocks/testnet` kullanın. WebZjs web cüzdanını kendiniz barındırıyorsanız, bu değeri `LIGHTWALLETD_PROXY` olarak ayarlayın.

## 3. WebZjs cüzdanına bağlanın

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) adresine gidin.
2. **MetaMask Snap ile bağlan** seçeneğine tıklayın.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask içinde bağlantıyı onaylayın.
4. Birleşik Adresinizi ve Şeffaf adresinizi gösteren hesap özetini inceleyin.
5. Cüzdanı kullanmadan önce eşitlemenin tamamlanmasını bekleyin.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Cüzdanınıza fon aktarın

- **ETH'yi ZEC ile takas edin.** LeoDex gibi bir hizmet kullanın ve ZEC varlıklarını korumalı adresinize gönderin.
- **Bir borsadan çekin.** Satın aldığınız ZEC varlıklarını WebZjs korumalı adresinize gönderin.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Korumalı kalın.** Tam gizlilik için korumalı adresinizi kullanın.

## 5. ZEC gönderin ve alın

1. WebZjs içinde **Bakiyeyi aktar** seçeneğini açın.
2. **Alıcının korumalı adresini** ve **tutarı** girin.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask içinde imzalayarak işlemi onaylayın.

Alınan fonlar, işlem onaylandığında WebZjs içinde görünür.

## 6. Doğrulama ve sorun giderme

MetaMask, ZEC varlıklarını doğrudan listelemez; bu nedenle güncel bakiyenizi **WebZjs** üzerinden kontrol edin. Bir sorun çıkarsa:

- Resmi ChainSafe Snap uygulamasını yüklediğinizi doğrulayın.
- Ağ ayarlarınızın doğru olduğunu kontrol edin.
- Adres biçiminin doğru olduğunu kontrol edin.
- Gerekirse **Snap ile bağlan** seçeneğini kullanarak yeniden bağlanın.

> **Güvenlik ipucu.** Yalnızca denetlenmiş ChainSafe Snap uygulamasını yükleyin ve onaylamadan önce izinlerini inceleyin.

## 7. Adres bileşenlerinizi kontrol edin

1. **Al** bölümünü açın. Birleşik Adresiniz varsayılan olarak gösterilir.
2. Adresi kopyalayıp [ZecBlock](https://zecblock.com) arama çubuğuna yapıştırın.
3. Blok gezgini, Birleşik Adresin tüm bileşenlerini listeler: **Orchard**, **Sapling** ve **Şeffaf** adresler.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Bilinmesinde fayda var

- Korumalı kanıtların oluşturulması biraz zaman alabilir. WebAssembly hesaplamayı tarayıcınızda yapar.
- Kurtarma kolaydır: MetaMask ve Snap uygulamasını yükleyin, ardından mevcut seed phrase'inizi içe aktarın.
- Snap varsayılan olarak korumalı ZEC kullanır. Şeffaf adreslere odaklanmaz.
- İşlemleri doğrulamak için [zecblock.com](https://zecblock.com) adresini kullanın.
