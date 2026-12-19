<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# BTCPay Server ile Zcash Desteği: Tam Kurulum ve Entegrasyon Rehberi

BTCPay Server, bir satıcının fatura oluşturmasına ve ZEC ödemelerini doğrudan kontrol ettiği bir cüzdana (wallet) kabul etmesine olanak tanır. Zcash eklentisi, her mağazayı bir görüntüleme anahtarı (viewing key) aracılığıyla ayrı bir alıcı hesaba bağlar; böylece ödeme sunucusu, ödemeleri harcamak için gereken anahtarları elinde tutmadan tespit edebilir.

Bu rehber, **30 Kasım 2026** tarihinde yayımlanan **Zcash eklentisi 2.0.0** sürümünü ve resmî Docker dağıtımını kapsar. 2.0 sürümü, birden çok mağaza cüzdanı, bir Zkool GraphQL arka ucu (backend) ve bellek havuzu bildirimleri ekler. Bildirilen en düşük BTCPay Server sürümü **2.3.7**’dir. [sürüm notlarına](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) ve [eklenti gereksinimlerine](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs) bakın.

> Eski bir eklentiyle zaten ZEC kabul ediyor musunuz? Eklentiyi veya cüzdan hizmetini değiştirmeden önce [Mevcut bir mağazayı yükseltme](#upgrading-an-existing-store) bölümünü okuyun. Eski genel cüzdan, bağımsız mağaza cüzdanlarına otomatik olarak dönüştürülmez.

<a id="table-of-contents"></a>

## İçindekiler

- [Gizlilik ve fonların kontrolü](#privacy-and-control-of-funds)
- [BTCPay Server ile Zcash kurulumu](#installing-btcpay-server-with-zcash)
- [Bir lightwalletd bağlantısı seçme](#choosing-a-lightwalletd-connection)
- [Bir mağaza cüzdanını bağlama](#connecting-a-store-wallet)
- [Mevcut bir mağazayı yükseltme](#upgrading-an-existing-store)
- [Bir ödemeyi test etme](#testing-a-payment)
- [Web sitenizi bağlama](#connecting-your-website)
- [Evde barındırma](#hosting-at-home)
- [Belgelendirme](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Gizlilik ve fonların kontrolü (Zcash payment)

Tam korumalı (shielded) bir Zcash ödemesi (Zcash payment), göndereni, alıcıyı ve aktarılan tutarı herkese açık blokzincir (blockchain) gözlemcilerinden gizler. İşlem (transaction) yine de blokzincirde bulunur ve ücreti (fee) gibi bilgiler herkese açık kalır. Şeffaf (transparent) bir adres içeren ödeme, şeffaf taraftaki bilgileri açığa çıkarır. [Bir Zcash işleminin anatomisi](https://zodl.com/anatomy-of-zcash/) bölümüne bakın.

Korumalı kullanım, müşterinin mağazaya verdiği bilgileri ortadan kaldırmaz. Satıcı, sipariş ve ödeme ayrıntılarını yine de bilir; ödeme sunucusu ve web trafiğini işleyen hizmetler de kendi görünürlüklerine sahiptir. Ödeme verilerinin yanı sıra müşteri kayıtlarını da koruyun.

<a id="how-btcpay-server-works"></a>

Eklenti 2.0’da ödeme akışı şöyledir:

1. Web siteniz, bir fatura oluşturması için BTCPay Server’ye istek gönderir.
2. Eklenti, mağazanın yalnızca izlemeye yönelik Zkool hesabından bir alıcı adres ister.
3. Zkool, herkese açık veya kendi barındırdığınız bir `lightwalletd` hizmeti tarafından sağlanan Zcash verilerini tarar.
4. BTCPay ödemeyi izler ve faturayı onay (confirmation) ayarlarına göre günceller.
5. Web siteniz bir bildirim alır veya API aracılığıyla faturayı kontrol eder.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Harcama cüzdanını ve kurtarma ifadesini (seed phrase) sunucudan ayrı tutun. BTCPay’e yalnızca **Birleşik Full Viewing Key (UFVK)** içe aktarın. Bir görüntüleme anahtarı cüzdan bilgilerini gösterir ancak harcama yetkisi veremez. Yine de hassastır: Onu elde eden biri kapsadığı etkinliği inceleyebilir.

Her mağazanın kendine ait ayrı bir Zcash hesabına ihtiyacı vardır. Birden çok mağaza, ana makinenin Zkool hizmetini paylaşabilir, ancak ana makine yöneticisi ödeme bilgilerini görebilir. Bu, paylaşılan bir hizmet içindeki mağaza hesaplarının ayrılmasıdır; sunucu işletmecisinden gizlilik değildir. [eklenti README dosyası](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) bu düzeni açıklar.

Harcama anahtarlarını sunucudan uzak tutmak, mevcut fonların çalınmış bir görüntüleme anahtarıyla harcanmasına karşı korur. Bu, ele geçirilmiş bir ödeme sayfasını zararsız hâle getirmez: Web sitesini kontrol eden bir saldırgan, gelecekteki müşterilere gösterilen adresi değiştirebilir.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## BTCPay Server ile Zcash kurulumu

### Ana makineyi hazırlama

Desteklenen bir Linux ana makinesi, yönetici kabuk erişimi, bir alan adı ve BTCPay’in veritabanı ile cüzdan verileri için kalıcı depolama kullanın. Eklentiyle uyumlu güncel bir BTCPay sürümü kullanın. Aşağıdaki herkese açık HTTPS kurulumu için alan adını ana makineye yönlendirin ve BTCPay’in bağlantı noktası ile güvenlik duvarı gereksinimlerini izleyin. İşletim sistemi ön koşulları ve Docker kurulumu için [resmî Docker dağıtım talimatlarını](https://docs.btcpayserver.org/Docker/installation/) izleyin.

Varsayılan Zcash yapılandırması, herkese açık bir `lightwalletd` hizmeti kullanır ve tam bir Zcash düğümü indirmez. Kendi Zebra düğümünüzü çalıştırmak önemli ölçüde daha fazla bellek ve disk alanı gerektirir; bu ana makineyi boyutlandırırken güncel [Zebra gereksinimlerini](https://zebra.zfnd.org/user/requirements.html) kullanın.

### Yeni bir sunucu kurma

BTCPay Docker talimatlarında açıklanan yönetici kabuğunda aşağıdakini çalıştırın. `btcpay.example.com` yerine alan adınızı yazın:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Bu örnek ZEC’yi etkinleştirir. Bitcoin’i de kabul etmek için kurulumu çalıştırmadan önce `export BTCPAYGEN_CRYPTO2="btc"` komutunu çalıştırın ve ek düğüm için kaynak ayırın. Mevcut bir kurulumda etkin para birimlerini ve diğer ayarları koruyun; ZEC’yi kullanılmayan bir `BTCPAYGEN_CRYPTO` yuvasına ekleyin.

**Resmî `btcpayserver/btcpayserver-docker` deposunu** kullanın. Mevcut [Zcash parçası](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml), Zkool GraphQL çalıştırır. `btcpay-zcash` çatalının `feat/zec` dalını kullanan eski talimatlar, önceki cüzdan arka ucunu açıklar.

HTTPS adresinizi açın ve ilk hesabı hemen kaydedin; bu hesap sunucu yöneticisi olur. Bir mağaza oluşturun, ardından **Plugins → Plugin Directory** bölümünü açıp **Zcash** eklentisini kurun. [eklenti dizini girdisinde](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) listelendiği gibi seçilen paketin **2.0.0** olduğunu doğrulayın ve istendiğinde BTCPay’i yeniden başlatın. Sonucu **Plugins → Installed Plugins** altında kontrol edin.

### Cüzdan hizmetini kontrol etme

Mevcut Docker parçası şu BTCPay ayarlarını sağlar:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQL uç noktası, herkese açık bir ödeme sayfası uç noktası değil, bir cüzdan yönetim hizmetidir. Varsayılan parça, Docker ağı içindeki kimliği doğrulanmamış erişime izin verir ve 8000 bağlantı noktasını ana makineye yayımlamaz. Erişimi güvenilir hizmetlerle sınırlı tutun. Ayrı bir alıcı veritabanı kullanın; harcama cüzdanı hizmeti bağlamayın.

Ayrı olarak yönetilen, JWT kimlik doğrulamalı bir Zkool hizmeti için eklenti `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`’yi destekler. Bağlantıyı koruyun ve token süresinin sona ermesini [yapılandırma referansında](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) açıklandığı gibi yönetin.

## Bir lightwalletd bağlantısı seçme

### Varsayılan herkese açık hizmeti kullanma

Standart `zcash` parçası, `--lwd-url https://zec.rocks:443` ile Zkool’yı başlatır. Ek bir parçaya gerek yoktur. Kullanılabilirlik ve eşzamanlama, kendi ana makinenizin yanı sıra bu hizmete de bağlıdır.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Başka bir hizmete bağlanma

Özelleştirmeden önce mevcut Zcash parçasını kopyalayın:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

`zcash-external.custom.yml` içinde, `--lwd-url`’den hemen sonraki URL’yi seçtiğiniz `lightwalletd` uç noktasıyla değiştirin. Dosyada Zkool hizmetini, birimleri ve BTCPay GraphQL ayarlarını koruyun. Herkese açık bir ağ üzerindeki bağlantı için TLS kullanın.

Bunun dışında özelleştirilmemiş bir dağıtım için bunu şu şekilde seçin:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Başka isteğe bağlı parçalar kullanıyorsanız, bunları noktalı virgülle ayrılmış listelerde tutun ve çakışan Zcash seçimlerini kaldırın. `ZCASH_LIGHTWALLETD` adlı bir `.env` girdisi, mevcut parçada uç noktayı değiştirmez.

<a id="running-your-own-zcash-full-node"></a>

### Kendi düğümünüzü çalıştırma

Resmî dağıtım ayrıca Zebra, `lightwalletd` ve Zkool içeren bir [Zcash tam düğüm parçasını](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) da içerir. Etkinleştirmeden önce mevcut görüntülerini, kaynak gereksinimlerini ve yapılandırmasını inceleyin. Başka isteğe bağlı parçalar içermeyen bir yapılandırmada bunu şu şekilde seçin:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Mevcut bir ana makinede ilgisiz parça seçimlerini koruyun. Ödeme kabul etmeden önce hem düğümün hem de alıcı cüzdanın eşzamanlanmasını bekleyin. Düğüm RPC’sini, `lightwalletd`’yi ve cüzdan yönetimi arayüzlerini gizli tutun; paketlenmiş yerel bağlantı şifrelenmemiştir. `lightwalletd`’yi güvenilir ana makine ağının dışına açarsanız [üretim rehberini](https://github.com/zcash/lightwalletd#production-usage) izleyin.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Bir mağaza cüzdanını bağlama

1. Harcama cüzdanınızda bu mağaza için ayrı bir alıcı hesap oluşturun ve kurtarma bilgilerini yedekleyin. Bu hesap için bir **UFVK** dışa aktarabilen bir cüzdan kullanın.
2. BTCPay’de doğru mağazayı seçin, ardından **Wallets → ZEC** bölümünü açın. Anahtarı içe aktarmak için mağazayı değiştirme izni gerekir.
3. UFVK’yi yapıştırın. Bir ana ağ UFVK’si `uview1` ile başlar. Kurtarma ifadesi, harcama anahtarı, normal ödeme adresi veya eski bağımsız Sapling görüntüleme anahtarı girmeyin.
4. **Birth Height** sağlarsanız hesabın ilk etkinliğindeki blok yüksekliğine eşit veya bundan daha düşük bir değer kullanın. Yeni oluşturulmuş bir hesap için ilk ödemesini almadan önce Zincir yüksekliğini kaydedin. Mevcut bir hesap için, önceki ödemelerin taramaya dâhil edilmesi amacıyla özgün doğum gününü veya daha erken bir yüksekliği kullanın.
5. Anahtarı içe aktarmak için **Add account** seçeneğine tıklayın. Alıcı hesap gösterildiğinde **Enabled** seçeneğini belirleyin, onay politikasını seçin ve **Save** seçeneğine tıklayın. Müşteri faturaları oluşturmadan önce eşzamanlamayı bekleyin.

Örneğin Zkool içinde mağazanın hesabını açın, hesap menüsünden **Backup** seçeneğini belirleyin ve **Viewing Keys** sayfasında **Full** seçeneğini seçin. Yalnızca gelen anahtarı değil, birleşik tam görüntüleme anahtarını kopyalayın. [Zkool’nin anahtar dışa aktarma talimatlarına](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys) bakın.

Eklenti, alıcı hesabın bu mağazaya ait olduğunu kontrol eder ve başka bir yere atanmış çakışan alıcı anahtarları reddeder. Bağımsız mağazalar için ayrı hesaplar kullanın. [cüzdan kurulum uygulamasına](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs) bakın.

2.0 sürümü, ödemeleri madenciliğe (mining) alınmadan önce tespit edebilir. ZEC ayarları bir **Zero Confirmation** seçeneği, onaylanmış ödeme seçenekleri ve özel bir onay eşiği içerir. Madenciliği bekleyen bir kurulum için **At Least One** veya daha yüksek bir eşik seçin. Sıfır onaylı uzlaşma, bir blokta yer almadan önce ödemeyi kabul etmek demektir; bunu yalnızca teslim politikanızla uyumlu olduğunda etkinleştirin.

## Mevcut bir mağazayı yükseltme

[2.0.0 sürüm notları](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0), mevcut işletmecilere ZEC ödemelerini devre dışı bırakmalarını, mevcut faturaların süresinin dolmasına izin vermelerini ve yeni bir cüzdana ile görüntüleme anahtarına geçmelerini söyler. [geçiş belgelendirmesi](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20), eski `walletd` kurulumlarını hâlihazırda Zkool kullanan mağazalardan ayırır.

Eski bir kurulum için:

1. Yeni ZEC faturaları oluşturmayı durdurun. Bekleyen faturaların tamamlanmasına veya sürelerinin dolmasına izin verin ve ödemelerini mutabık hâle getirin.
2. BTCPay PostgreSQL veritabanını ve eşleşen cüzdan verilerini birlikte yedekleyin. Geç ödemeler için eski cüzdanı ve harcama anahtarı yedeğini kullanılabilir tutun. Yükseltmeyi geri yüklenmiş bir kopyada test edin.
3. Eklentiyi **2.0.0** sürümüne güncelleyin ve yeni cüzdan parçasını edinmek için resmî Docker dağıtımında `btcpay-update.sh` çalıştırın. Özel bir parça kullanıyorsanız bu yapılandırmayı da güncelleyin.
4. Yeni bir alıcı hesap oluşturun. Mevcut bir BTCPay mağazasını yeniden kullanıyorsanız, yeni UFVK’yi **Wallets → ZEC** altında içe aktarmadan önce aşağıda açıklandığı gibi eski ZEC yapılandırmasını temizleyin.
5. Yeni bir faturayı test edin, ardından ödenmemiş siparişler için değiştirme faturaları oluşturun ve ZEC ödeme sayfasını yeniden açın.

Hâlâ eski ZEC yapılandırmasına sahip bir mağazayı yeniden kullanmak için belgelenmiş Greenfield işlemi `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`’dir. Geçiş hazırlıklarını tamamladıktan sonra bunu kullanın, ardından yeni anahtarı içe aktarın. Bu işlem, fatura geçmişini korurken mağazanın ödeme yöntemi ayarını kaldırır. Bu bir geçiş işlemidir, normal bir kurulum adımı değildir.

Eski bir adrese gönderilen ödeme önceki cüzdana ulaşmaya devam eder. Ödemeyi orada mutabık hâle getirin; eklentiyi yükseltmek eski adresleri yönlendirmez veya fonları aktarmaz.

Ön sürüm Zkool arka ucunu zaten kullanan mağazalar için README dosyasındaki ayrı talimatları izleyin: Alıcı veritabanını ve mağaza/hesap kimliğini koruyun. Doğrulanmış içe aktarmalar adreslerini koruyabilirken, eski bir hesap numarası ve etiketi tek başına hesabın yalnızca izlemeye yönelik olarak içe aktarıldığını kanıtlamak için yeterli değildir. Geri alırsanız eşleşen veritabanını, cüzdan verilerini ve eklentiyi birlikte geri yükleyin.

<a id="test-your-zec-payment-flow"></a>

## Bir ödemeyi test etme

**ZEC** içinde küçük bir fatura oluşturun ve bunu farklı bir cüzdandan ödeyin. Tutarı ve adresi, alıcı cüzdanda gösterilen ödemeyi ve son BTCPay fatura durumunu kontrol edin.

Onaylanmış ödeme politikasıyla bir fatura, ödeme tespit edildiğinde normalde **New** durumundan **Processing** durumuna, gerekli onay eşiğine ulaşıldığında da **Settled** durumuna geçer. Görsel bir ödeme sayfası animasyonu, fatura durumunu kontrol etmenin yerine geçmez. Sıfır onaylı uzlaşma etkinse **Settled**, tek başına bir blokta yer aldığını kanıtlamaz.

Müşteri siparişlerini bağlamadan önce entegrasyonunuzun süresi dolmuş faturayı, kısmi ödemeyi ve yinelenen bildirimleri nasıl ele aldığını da kontrol edin. Siparişi faturasıyla eşleştirin ve teslimden önce ödeme istisnalarını kontrol edin. [BTCPay fatura belgelendirmesine](https://docs.btcpayserver.org/Users/invoices/) bakın.

<a id="integrating-btcpay-server-with-your-website"></a>

## Web sitenizi bağlama

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Fatura oluşturabilen ve görüntüleyebilen, mağaza kapsamlı bir API anahtarı oluşturun. Bunu arka ucunuzda tutun. Tarayıcı JavaScript’sine veya herkese açık bir sayfaya koymayın. Başka izinleri yalnızca entegrasyonun ihtiyacı olduğunda ekleyin.

<a id="example-creating-an-invoice-via-api"></a>

Şu adrese bir fatura isteği gönderin:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Örneğin:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN`, eklentinin ödeme yöntemi tanımlayıcısıdır. Yanıt **`id`** ve **`checkoutLink`** içerir. Fatura kimliğini siparişle birlikte kaydedin ve müşteriyi bu ödeme sayfası bağlantısına gönderin. Her yeni sipariş için yeni bir fatura oluşturun; tamamlanmış veya süresi dolmuş bir faturayı kalıcı ödeme düğmesi olarak kullanmayın. [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice)’ye bakın.

<a id="setting-up-a-webhook-optional"></a>

### Ödeme bildirimleri

Arka ucunuzun fatura olaylarını alması için mağaza ayarlarına bir webhook ekleyin. Güvenilir bir yoklama entegrasyonu da API aracılığıyla fatura durumunu okuyabilir.

Bir webhook entegrasyonu için:

- Webhook gizli anahtarını ve özgün istek gövdesinin `HMAC-SHA256` değerini kullanarak `BTCPay-Sig` üst bilgisini doğrulayın.
- Bir siparişi iki kez teslim etmeden yinelenen gönderimleri işleyin.
- Teslimden önce `InvoiceSettled` kullanın ve faturayı, beklenen siparişi, tutarı, para birimini ve ödeme istisnalarını doğrulayın. Tek başına bir tespit olayı yeterli değildir.
- Ödeme işlemeyi tarayıcı yönlendirmesinden bağımsız tutun; müşteri ödeme sayfasını kapatabilir.

[Greenfield entegrasyon rehberi](https://docs.btcpayserver.org/Developers/api/) fatura olaylarını ve webhook işlemeyi kapsar.

<a id="cms-integration"></a>

### WooCommerce

Bakımı sürdürülen **BTCPay Server for WooCommerce V2** entegrasyonunu kullanın. WordPress içinde **WooCommerce → Settings → BTCPay Settings** bölümünü açın ve bağlantı sihirbazını izleyin. Yetkilendirme akışı, entegrasyonun gerektirdiği API anahtarını ve webhook’u oluşturur. Ardından ağ geçidini **WooCommerce → Settings → Payments** altında etkinleştirin.

Bağlı BTCPay mağazasında ZEC’yi etkinleştirin, ardından bir test siparişi verin ve ödemenin WooCommerce sipariş durumunu amaçlandığı şekilde değiştirdiğini doğrulayın. [resmî WooCommerce V2 rehberini](https://docs.btcpayserver.org/WooCommerce/) izleyin.

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Düğmeler ve basit mağazalar

Statik bir web sitesi veya bağış sayfası için BTCPay’in oluşturduğu **Pay Button** ya da bir **Point of Sale** uygulaması kullanın. Bunlar ödemeler için faturalar oluşturur. Bir düğme için **Plugins → Pay Button** bölümünü açın, talimatlara göre mağaza için herkese açık fatura oluşturmayı etkinleştirin ve oluşturulan formu kopyalayın. Mağazada ZEC etkinken düğmeyi veya uygulama bağlantısını test edin.

Normal bir `/i/{invoiceId}` bağlantısı tek bir faturaya aittir. Bu bağlantı o ödeme için müşteriye gönderilebilir, ancak her ziyaretçi için yeniden kullanılabilir bir ödeme sayfası değildir. [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) ve [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app) bölümlerine bakın.

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Evde barındırma

BTCPay, müşteriler ödeme yaptığında kullanılabilir durumda kaldığı takdirde bir ev sunucusunda çalışabilir. Bir Cloudflare Tunnel, gelen bağlantı noktası yönlendirmesi olmadan web arayüzünü erişilebilir hâle getirebilir. Docker yığınıyla eşleşen bir dağıtım için [BTCPay Cloudflare Tunnel talimatlarını](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) izleyin.

Elle yönetilen bir tünel için `cloudflared tunnel login` bir hesap sertifikası oluşturur; `cloudflared tunnel create` tünelin `<UUID>.json` kimlik bilgileri dosyasını oluşturur. Yapılandırmada bu gerçek dosya yolunu kullanın ve DNS rotasını açıkça oluşturun. Bunlar farklı kimlik bilgileri ve adımlardır; Cloudflare’nin [yerel tünel rehberine](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/) bakın.

Cloudflare, web sitesinin HTTPS trafiği için aracı olur. Bir tünel kaynak adresini sıradan ziyaretçilerden gizleyebilir, ancak ödeme sayfasını Cloudflare için anonim hâle getirmez. BTCPay web arayüzünü tünel üzerinden açın; Zkool GraphQL uç noktasını veya düğüm RPC’sini açmayın.

<a id="conclusion"></a>
<a id="resources"></a>

## Belgelendirme

- [Zcash eklentisi 2.0.0 sürümü](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Eklenti yapılandırması ve geçiş](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Resmî BTCPay Docker dağıtımı](https://github.com/btcpayserver/btcpayserver-docker)
- [Mevcut Zcash Docker parçası](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API referansı](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay yedekleme ve geri yükleme](https://docs.btcpayserver.org/Docker/backup-restore/)
