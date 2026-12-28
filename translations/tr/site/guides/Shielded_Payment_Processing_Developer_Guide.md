<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Güvenilir korumalı (shielded) Zcash payment işleme: geliştirici uygulama kılavuzu

## Kısaca

- Her faturaya tek bir hesaptan, yalnızca Orchard için kullanılan ayrı bir adres verin ve ödemeleri bu adres üzerinden eşleştirin. Memo’lara göre eşleştirme yapmayın.
- Tutarları tam sayı zatoshi olarak tutun. Bir faturanın durumunu elle belirlemek yerine, her eşitlemede aldığı ödemelerden hesaplayın.
- Zallet'ın `z_listtransactions`'unu değil, `z_listunspent`'ını sorgulayın ve yalnızca cüzdan eşitlenmiş olduğunu bildirirken onun söylediklerine göre işlem yapın.
- Sıradan siparişlerde yaklaşık 30 onay (12,5 dakika) bekleyin; bloklar daha hızlı üretilmeye başlamadan önce cüzdanların beklediği süre de buydu. Bir yeniden düzenlemenin artık Zincir’de olmayan bir ödemenin sayılmasına yol açmaması için, genç ödemelerin blok hash’lerini kendi düğümünüzle denetleyin.
- Eksik, mükerrer, geç gelen ve düşen ödemelere hazırlıklı olun. Korumalı bir ödeme gönderenin adresini içermez; bu nedenle para iadesi için müşteriden bir adres almanız gerekir.
- Zallet henüz bir Orchard görüntüleme anahtarını içe aktaramıyor. [Alıcı hesabı oluşturma](#set-up-a-receiving-account) bunun yerine ne yapmanız gerektiğini açıklıyor.

Bu kılavuz, bir mağazanın veya uygulamanın “Bir müşteri ZEC gönderdi” bilgisini “Bu sipariş ödendi” durumuna dönüştüren kısmını ele alır: faturalar, tespit, onaylar, yeniden düzenlemeler ve gerçek müşterilerin yarattığı can sıkıcı durumlar. Kendi [Zebra](/zcash-tech/zebra-full-node) düğümünü ve [Zallet](/zcash-tech/zallet) cüzdanını çalıştıran geliştiriciler için yazılmıştır. Bunları kendiniz çalıştırmak istemiyorsanız [BTCPay Server'ın Zcash eklentisi](/guides/btcpayserver-zcash-plugin) veya [ödeme işleyicilerinden](/using-zcash/payment-processors) biri bunları sizin için halleder.

Aşağıdaki her kural, küçük bir Node.js ödeme motorundan çalışan kodla birlikte verilir. Herhangi bir bağımlılığı yoktur ve bu sayfadaki tüm senaryoları uygulayan bir test paketiyle gelir: [yardımcı kod ve testler](https://github.com/pearl-max468/zec-shielded-payments-example).

[Korumalı ödemeleri tespit etme](/zcash-tech/detecting-shielded-payments), hiçbir şeyin adres üzerinden dizine eklenemediği bir Zincir’de cüzdanın ödemeleri nasıl bulduğunu ve bunun maliyetini açıklar. Bu sayfa, o yazının kaldığı yerden devam eder.

## Neler oluşturuyorsunuz?

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Tasarımı üç kural bir arada tutar:

1. **Her fatura için bir adres.** Bir faturanın adresine yapılan ödeme o faturaya aittir. Memo ayrıştırma, tutara göre eşleştirme yoktur.
2. **Durum atanmaz, türetilir.** Her eşitleme, kaydedilmiş ödemeleri temel alarak açık durumdaki her faturanın durumunu yeniden hesaplar. Aynı eşitlemeyi iki kez çalıştırın veya bir çökmeden sonra yeniden oynatın; sonuç değişmez.
3. **Zincir’de ne olduğuna düğümünüz karar verir.** Cüzdan, hangi ödemeleri bulduğunu bildirir. Kendi Zebra düğümünüz ise bunların bulunduğu blokların hâlâ Zincir’in parçası olup olmadığını belirler.

## Başlamadan önce

- **Sürümler.** Buradaki her şey Zallet v0.1.0-beta.5 (17 Aralık 2026) ve Zebra v8.0.1 sürümleriyle denetlenmiştir. Zallet beta.5 için `zebrad` 8.0.0 veya üzeri gerekir; Mainnet’te NU8 etkinleştirmeyen 8.0.0 sürüm adayları yeterli değildir. `zebrad`'ı `indexer` özelliğiyle derleyin, `indexer_listen_addr` ayarını yapın ve Zallet ile aynı makinede çalıştırın; [Zallet kitabında](https://zcash.github.io/zallet/) anlatıldığı gibi. Zallet Zincir arka ucu yalnızca Linux üzerinde çalışır.
- **Zallet beta sürümündedir.** RPC adları ve alanları sürümler arasında değişir. Bu sayfadaki bir alan adına güvenmeden önce, [Zallet hızlı başvuru kaynağında](/using-zcash/zallet-quick-reference-guide) önerildiği gibi kendi ikili dosyanızda `zallet rpc help` komutunu çalıştırın.
- **Zebra'ı güncel tutun.** Zebra sürümleri, kimsenin eski konsensüs kurallarını çalıştırmaması için kendilerini sabit bir yükseklikte durdurur. v8.0.1 sürüm notlarına göre 8.0.x, 3.752.931 numaralı bloktan sonra uyarı verir ve 3.777.123 numaralı bloktan sonra, yaklaşık 12 Ocak 2027'de durur. Durdurulmuş bir düğümde çalışan ödeme sunucusu ödemeleri göremez; bu nedenle düğüm yüksekliği için uyarı ayarlayın.
- **Her bağlantı noktasını gizli tutun.** Zallet'ın ve Zebra'ın JSON-RPC’si Temel kimlik doğrulamalı, düz HTTP’dir. Zallet'ın Zincir durumunu okumak için kullandığı Zebra dizinleyici bağlantı noktasında (`indexer_listen_addr`) hiç kimlik doğrulama yoktur. Hepsini `127.0.0.1` adresine bağlayın. Zallet, `allow_insecure_remote_bind` ayarını yapmadığınız sürece döngüsel geri olmayan bir `bind`'ı kabul etmez. Zallet kimlik bilgilerini `zallet add-rpc-user <name>` ile oluşturun.
- **Zebra'ın JSON-RPC’sini etkinleştirin.** `listen_addr` ayarını yapana kadar kapalıdır; Mainnet için önerilen değer `127.0.0.1:8232`'tır. Varsayılan olarak Zebra kimlik doğrulaması için bir çerez dosyası yazar; isterseniz `rpc_user` ve `rpc_password` ayarlarını da yapabilirsiniz. Zallet bunu bellek havuzu ve işlem göndermek için kullanır; hizmetiniz ise blok hash’leri için kullanır.

## Alıcı hesabı oluşturma

Ödeme sunucusunun gelen ödemeleri görmesi ve adresler vermesi gerekir. Ancak sunucunun para harcayamaması gerekir. Bunu nasıl yapacağınız, Zallet'ın bugün sahip olduğu bir eksikliğe bağlıdır.

**Zallet henüz bir Orchard görüntüleme anahtarını içe aktaramıyor.** v0.1.0-beta.5 sürümünde `z_importviewingkey` yalnızca Sapling genişletilmiş tam görüntüleme anahtarlarını (`zxviews…`) kabul eder. Birleşik tam veya gelen görüntüleme anahtarı “Invalid viewing key” hatası verir. Yalnızca Sapling görüntüleyebilen bir hesap Orchard ya da Ironwood ödemelerini göremez. NU8 tarihinden bu yana Sapling havuzuna yeni değer giremediği için yalnızca hâlâ Sapling fonu olan müşteriler Sapling adresine ödeme yapabilir. Yalnızca Sapling kullanan bir hesap neredeyse tüm ödemeleri kaçırır. [Zallet sayfasında](/zcash-tech/zallet) birleşik görüntüleme anahtarlarının içe aktarılabildiği yazıyor, ancak beta.5 kaynak kodu bunu desteklemiyor.

Bu durumda işe yarayan iki kurulum seçeneği kalıyor.

### Seçenek 1: Alıcı hesabı kendisine ait, kilitli bir Zallet

Zallet, anımsatıcı ifadeleri ve harcama anahtarlarını her zaman bir [`age`](https://age-encryption.org) kimliğiyle şifreler; bu kimlik bir parola ile korunabilir. Kimliği hiç açılmayan bir Zallet yine de başlar, blokları ve bellek havuzunu tarar ve bu kılavuzda kullanılan tüm çağrılara yanıt verir: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` ve `getwalletstatus`. Tarama için yalnızca görüntüleme anahtarları gerekir; Zallet bunları `wallet.db` içinde şifrelenmemiş olarak tutar. `z_sendmany` veya `z_sendfromaccount` gibi para harcayacak tüm çağrılar -13, “Wallet is locked” hatasıyla başarısız olur.

Sunucu herhangi bir trafik almadan önce kurulumu tamamlayın:

1. Zallet durdurulmuşken parola korumalı bir kimlik ve anımsatıcı ifade oluşturun. Uzun bir parola seçin ve bunu sunucuda saklamayın.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Anımsatıcı ifadenin yedeğini alın. Zallet bunu hiçbir zaman görüntülemez; bu nedenle ifadeyi dışa aktarın, dışa aktarılan dosyanın şifresini `age` aracıyla çözün, kelimeleri çevrimdışı olarak bir yere yazın ve şifresi çözülmüş bir kopyayı saklamayın. Ardından yedeklemeyi, Zallet hâlâ durdurulmuşken doğrulayın. Bunu yapana kadar hem `z_getnewaccount` hem de `z_getaddressforaccount` -18 hatası verir.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Zallet'ı başlatın ve eşitlenmesini bekleyin. Bir dakikalığına kilidini açın, yalnızca müşteri ödemeleri için bir alıcı hesabı oluşturun ve yeniden kilitleyin. `@-`, parolanın kabuk geçmişinize kaydedilmemesi için `zallet rpc`'ın parolayı ekrana yansıtmadan istemesini sağlar.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Bundan sonra bu cüzdanın kilidini ödeme sunucusunda asla açmayın. Yeniden başlatmanın ardından kilitli hâle döner; çünkü Zallet başlangıçta parolayı hiçbir zaman sormaz.

Parayı taşımak için işlemi başka bir yerde imzalayın:

- Anımsatıcı ifadeyi başka bir makinedeki bir cüzdanda geri yükleyin ve fonları soğuk depolamaya aktarın veya
- Anahtara ihtiyaç duymayan `pczt_create` ve `pczt_prove` ile işlemi sunucuda oluşturun. İşlemi, seed’i tutan bir cüzdandaki `pczt_sign` ile imzalayın. Cüzdanın harcamayı kaydetmesi için `pczt_extract` komutunu sunucuda yeniden çalıştırın ve işlemi Zebra'ın `sendrawtransaction`'u ile yayınlayın.

Alıcı hesabında çok az para kalması için sık sık süpürme yapın. Süpürme, ihtiyaç duyduğunuz hiçbir şeyi silmez: `z_listtransactions` harcanmış ödemeleri yine listeler.

Bu kurulumda bir sunucunun çalınmasının neleri açığa çıkaracağını bilin:

- Görüntüleme anahtarları ve geçmiş `wallet.db` içinde şifrelenmemiş olarak tutulduğu için hesabın aldığı ve alacağı tüm ödemeler.
- Şifrelenmiş anımsatıcı ifade. Fonlar yalnızca parola güvende kaldığı sürece güvendedir.

### Seçenek 2: Birleşik görüntüleme anahtarı kabul eden tarayıcı

Sunucuya şifrelenmiş hâliyle bile herhangi bir harcama bilgisi koyulmaması gerekiyorsa, birleşik görüntüleme anahtarını kabul eden bir tarayıcı kullanın. [BTCPay Server Zcash eklentisi](/guides/btcpayserver-zcash-plugin) bunu Zkool arka ucuyla ve bir UFVK ile yapar. Bu kılavuzdaki motorun yalnızca üç cüzdan çağrısına ihtiyacı vardır: `addressForIndex`, `status` ve `listReceived`. Bu nedenle Zallet bağdaştırıcısını başka bir tarayıcıyla değiştirebilir, geri kalan her şeyi aynı bırakabilirsiniz. Zallet birleşik görüntüleme anahtarlarını içe aktarabildiğinde, gelen görüntüleme anahtarından oluşturulan bir hesap en basit kurulum olacaktır.

Sizin için tarama yapan her şeyin Ironwood desteği olmalıdır. Ironwood notları, Orchard notlarından farklı bir düz metin başlangıç baytı kullanır ([ZIP 2005](https://zips.z.cash/zip-2005)); dolayısıyla tarayıcının bunları okuyabilmesi için Ironwood hakkında bilgi sahibi olması gerekir. Bir tarayıcıya güvenmeden önce bunu kontrol edin. [Görüntüleme anahtarları](/zcash-tech/viewing-keys) başlıklı yazıda, Zkool'ın Ironwood desteğini 6.24.0 sürümünde eklediği belirtiliyor. Anahtarın kendisinde sorun yoktur: NU6.3 sürümünden önce oluşturulan bir görüntüleme anahtarı da Ironwood ödemelerini bulur ([ZIP 326](https://zips.z.cash/zip-0326)).

## Fatura oluşturma

### Tutarı zatoshi cinsinden sabitleme

Fatura oluşturulurken fiyatı bir kez ZEC cinsine dönüştürün ve tam sayı zatoshi olarak saklayın (1 ZEC = 100.000.000 zatoshi). ZEC tutarlarını asla kayan noktalı sayılar olarak toplamayın veya karşılaştırmayın: JavaScript `0.1 + 0.2 !== 0.3` içinde.

Teklif ettiğiniz döviz kurunun fazla değişmemesi için faturaya varsayılan olarak 15 dakika gibi kısa bir geçerlilik süresi verin. ZIP 321 isteğini ödeyen bir cüzdan, ağ ücretini tutarın üzerine ekler; böylece tutarın tamamı ulaşır. Para çekme ücretini tutardan kesen bir borsa eksik ödeme yapar ve fatura `underpaid` olarak görünür.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Yeni bir adres verme

Tek bir hesap, fiilen sınırsız sayıda farklılaştırılmış adres oluşturabilir. Görüntüleme anahtarı olmadan hiç kimse bunların aynı cüzdana ait olduğunu anlayamaz ve hepsini taramanın maliyeti tek bir adresi taramakla aynıdır. Her fatura için yeni bir adres türetmek üzere fatura numarasının sırası olan bir farklılaştırıcı indeksi kullanın:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Yalnızca `["orchard"]` isteyin:

- **Ironwood ödemeleri Orchard alıcılarına ulaşır.** Ayrı bir Ironwood alıcı türü yoktur. Bir alıcı bir havuza değil, Orchard protokolüne aittir ve NU6.3 sürümünden bu yana gönderen bir cüzdan ödemeyi Ironwood havuzuna göndermelidir ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling yeni fonlara kapalıdır.** [NU8](/zcash-tech/nu8) Aralık 2026'da etkinleştirildiğinden beri Sapling havuzu yeni değer kabul etmez ve cüzdanlar Sapling alıcısı içeren birleşik adresler oluşturmamalıdır ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Şeffaf bir alıcı ödemeyi herkese açık hâle getirir.** `receiver_types` alanını boş bırakmak da bir alıcı ekler ve Zallet'ı sonunda yeni adres vermeyi reddeden şeffaf adres aralığı sınırına çeker.

Aynı alıcı türleriyle aynı indeksi iki kez istemek aynı adresi verir. Bu sayede çağrıyı güvenle yeniden deneyebilirsiniz. İndeksi faturayla birlikte saklayın ve aynı indeksi asla iki faturaya vermeyin.

Ödemeleri görüntülediğiniz tam dizeye göre eşleştirmeyin. `z_listtransactions`, her note için cüzdanın kaydettiği adresi bildirir ve bunun görüntülediğiniz dizeyle aynı olacağı garanti edilmez. Bunun yerine, yalnızca o alıcıyı içeren bir birleşik adres için `z_listunifiedreceivers` tarafından döndürülen `orchard` değerine göre eşleştirme yapın:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

“Öde” düğmesine çift tıklanması iki fatura oluşturmamalıdır. Sipariş kimliğini veritabanında benzersiz yapın ve zaten varsa mevcut faturayı döndürün.

### Süreyi hem zaman hem de blok cinsinden belirleme

İki geçerlilik değeri kaydedin:

- `expires_at`: Ödeme sayfanız için saat zamanı.
- `expiry_height`: Geçerli yükseklik artı geçerlilik süresinin 25 saniyeye bölümü. Böylece müşterinin ödeme yaptığı sırada arka ucunuz çalışmıyorsa Zincir’e dayalı bir son tarih elde edersiniz.

Bir ödeme, `expires_at` tarihinden önce gördüyseniz veya `expiry_height` yüksekliğinde ya da daha düşük bir yükseklikte madencilikle eklendiyse faturaya sayılır. [uç durumlar](#edge-cases) bölümü, ikisinin de neden gerekli olduğunu gösterir.

### Ödeme isteği gösterme

Adresi ve tutarı bir [ZIP 321](https://zips.z.cash/zip-0321) URI’sine ekleyip QR kodu ve bağlantı olarak gösterin. Böylece müşterinin cüzdanı tüm alanları doldurur ve müşteri yalnızca onay verir. [Ödeme isteği URI’leri](/using-zcash/payment-request-uris), kullanıcılar için biçimi açıklar.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Tutarı, en fazla 8 ondalık basamak içeren düz bir ZEC ondalık sayısı olarak yazın. Eklerseniz memo, dolgusu olmayan ve en fazla 512 bayt uzunluğunda base64url biçiminde olmalıdır. Şeffaf bir adrese eklenen memo, URI’nin tamamını geçersiz kılar. Yardımcı kod URI’leri bu şekilde oluşturur ve ZIP 321'in kendisindeki örneklere göre denetler.

Memo’ya ihtiyacınız yoktur. Adres faturayı zaten tanımlar ve memo’yu müşterinin cüzdanı belirlediğinden ona güvenilemez. Müşterinin kendi kayıtları için bir memo istiyorsanız, bunu sipariş referansıyla sınırlı tutun ve içine asla kişisel veri koymayın.

## Ödemeleri algılama

### Kısa aralıklarla sorgulayın

Zallet, `walletnotify` ile eşdeğer bir `external.notify` ayarına sahiptir, ancak bu henüz uygulanmamıştır: Zallet, seçeneğin kullanılmadığına dair bir uyarı kaydeder. Abonelik API’si de olmadığından sorgulama yapın. Zallet, düğümün mempool’unu her saniye denetler; bu nedenle 5 ila 10 saniyede bir sorgulama yapmak yeterlidir. Tek bir süreçte iki sorgulamanın asla çakışmamasını sağlayın.

### `z_listtransactions` öğesini okuyun, `z_listunspent` öğesini değil

`z_listunspent`, ilk bakışta doğru çağrı gibi görünür, ancak beta.5 sürümünde ödemeleri algılamak için doğru seçenek değildir:

- `minconf` değeri 0 olarak ayarlansa bile mempool ödemelerini hiçbir zaman listelemez.
- 1.000 zatoshi veya daha az değerli note’ları gizler; ZIP 2009’da ZIP 317 olan marjinal ücreti 5.000’den düşürmüştür.
- Bir ödemeyi harcayan işlem oluşturduğunuz anda ödeme buradan kaybolur; dolayısıyla fonlarınızı tek seferde başka bir yere aktarmak ödeme geçmişinizi siler.
- `addresses` filtresi, birden fazla adres verdiğinizde hiçbir eşleşme bulmaz.

Kaynak kodunda deneysel olarak işaretlenmiş olan `z_listtransactions`, madenciliği yapılmış ve yapılmamış işlemleri; her çıktının adresini ve zatoshi cinsinden değerini listeler. `end_height` öğesini eklemeyin; çünkü Zallet, yalnızca bu öğe belirtilmediğinde madenciliği yapılmamış işlemleri içerir. Ardından yalnızca gerçek müşteri ödemesi olan çıktıları tutun:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

`from_account` ve `is_change` denetimleri, kendi idari işlemlerinizin de kayıtlara karışmasını önler. Bir hesapta NU6.3 öncesinden kalan Orchard fonlar varsa, bunları [turnike](/zcash-tech/the-turnstile) üzerinden taşımak, müşterinin Orchard fonlarından ödeme yapmış gibi görünen işlemler oluşturabilir ([ZIP 318](https://zips.z.cash/zip-0318)). Aradaki fark, paranın nereye gittiğidir: taşıma çıktıları, hiçbir zaman başkalarına vermediğiniz dahili para üstü alıcılarına gider. Bu nedenle ödemeleri, işlemin nasıl göründüğüne göre değil, hangi alıcıya ulaştığına göre sınıflandırın. NU6.3 sonrasında oluşturulan bir alıcı hesapta hiçbir zaman Orchard fon bulunmaz; dolayısıyla bu işlemleri görmez.

Her ödemeyi `(txid, pool, output_index)` anahtarı altında saklayın. Mutabakatı idempotent yapan bu anahtardır: yeniden taramalar, yinelenen satırlar ve tekrarlanan eşitlemeler tek bir çıktının iki kez sayılmasına asla yol açamaz. Aynı faturayı iki çıktıyla ödeyen tek bir işlem iki satır olarak kaydedilir ve ikisi de sayılır.

### Yalnızca eşitlenmiş bir cüzdanla mutabakat yapın

Zallet eşitlenirken veya bir yeniden düzenlenmeden kurtarılırken eşitleme kilidi etkin olur. `getwalletstatus` bunu bildirir:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

Buradaki `locked`, cüzdan şifrelemesini değil, “eşitlenmemiş” durumunu ifade eder. Şu durumlarda eşitlemenin tamamını atlayın:

- `locked` doğruysa veya `wallet_tip` ya da `fully_synced_height` eksikse.
- `fully_synced_height`, düğümünüzün birkaç bloktan daha fazla gerisindeyse.
- Düğümünüzde o yükseklikte `wallet_tip.blockhash` yoksa; bu, cüzdanın düğümün bıraktığı bir dalda olduğu anlamına gelir.

Atladığınız bir eşitleme sırasında faturanın süresini asla doldurmayın. Henüz taramadığınız bir ödeme, cüzdanın ulaşmadığı bir blokta bulunuyor olabilir.

## Onay sayısını seçin

[ZIP 218](https://zips.z.cash/zip-0218), NU7 Kasım 2026’da etkinleştiğinde blok aralığını 25 saniyeye düşürdü. Daha hızlı bloklar, bunların daha fazlasının geçersiz kalması demektir. ZIP 218, teorik geçersiz kalma oranını yaklaşık %3,3 olarak veriyor; bu oran NU7 öncesinde gözlemlenen %0,4’tü ve 99 düğümlü bir geliştirme ağında yapılan testte %4,9 ölçüldü. Dolayısıyla tek onaylı bir ödemenin geri alınma olasılığı eskisinden daha yüksektir.

Satıcılar için belirlenmiş resmî bir onay sayısı yoktur. En yakın öneriler şunlardır:

- [ZIP 315](https://zips.z.cash/zip-0315), bir cüzdanın başka birinden gelen fonları harcanabilir saymasından önce 10 onay beklenmesini önerir. Bu sayı, 10 bloğun 12,5 dakika sürdüğü 25 saniyelik bloklardan önce belirlenmişti.
- ZIP 218, bu sürenin nasıl çevrileceğini açıklar. Hash gücüne dayalı modellerde, aynı geri alma koruması artık sürenin üçte birinden biraz fazlasında sağlanır. Ekonomik modellerde ise gereken süre yaklaşık olarak aynıdır. Eskiden beklenen 12,5 dakika, şimdi yaklaşık 30 blok demektir.
- [ZIP 203](https://zips.z.cash/zip-0203): “Arayüzler ve hizmetler, Zcash içindeki sıfır onaylı işlemlere asla güvenmemelidir.”

| Onay sayısı | 25 saniyede geçen süre | Makul kullanım |
|:--|:--|:--|
| 0 (görüldü, madenciliği yapılmadı) | saniyeler | “Ödeme alındı, onay bekleniyor” mesajını gösterin. Bu aşamada ürünü asla göndermeyin |
| 10 | yaklaşık 4 dakika | Nadir bir geri almanın kabul edilebilir bir kayıp olduğu küçük tutarlar |
| 30 | 12,5 dakika | Olağan siparişler: NU7 öncesindeki 10 blokla aynı bekleme süresi |
| 60 veya daha fazla | 25 dakika veya daha fazla | Yüksek değerli veya geri alınamaz teslimatlar |

[NU7 sayfa](/zcash-tech/nu7) da aynı noktaya değinir: alışkanlıklarınıza göre değil, ihtiyaç duyduğunuz süreye ve güvenliğe göre bir sayı seçin. Hangi sayıyı seçerseniz seçin, onayları düğümünüzün son bloğuna kadar değil, `fully_synced_height` yüksekliğine kadar sayın; böylece cüzdanın henüz taramadığı blokları asla hesaba katmazsınız.

## Yeniden düzenlenmeleri ele alın

Yeniden düzenlenme (reorg), en son blokların farklı bir blok kümesiyle değiştirilmesidir. Değiştirilen bir bloktaki ödeme ya yeni bir blokta yeniden görünür (yaygın durum) ya da çakışan bir işlem kazandığı için kaybolur (nadir durum).

Zallet, cüzdan tarafındaki işlemleri yönetir. Her uç blok değişikliğinde çatallanma noktasını bulur, geriye sarar ve yeniden tarar. Geriye sarma noktasının üzerindeki işlemler silinmek yerine madenciliği yapılmamış olarak işaretlenir ve yeniden madenciliği yapılana ya da süreleri dolana kadar `mined_height: null` ile listelenmeye devam eder.

Ne kadar derine inebilen bir yeniden düzenlenmeye karşı korunmanız gerektiği, ne kadar süre boyunca izleme yapacağınızı belirler. Yerel bir düğüm ilkesi olarak Zebra, yaklaşık 7 saate karşılık gelen en fazla 1.000 bloğu geri alabilecek şekilde tutar. Ağır yük altında bu sayı 100’e kadar düşebilir. ZIP 218, uygulamaların en az 600 bloğu geri almayı desteklemesi gerektiğini belirtir. Mainnet’te henüz kesinleşme sağlayan bir mekanizma yoktur: Crosslink yalnızca Shielded Labs’ın Feature Net üzerinde çalışır.

Cüzdanın bildirdiklerini sakladığınız için hizmetiniz yine de kendi denetimlerini yapmalıdır. İşleme motoru, madenciliği yapılmış her ödemenin blok hash’ini kaydeder ve her eşitlemede iki ucuz denetim yapar:

1. Son eşitlemedeki uç blok hâlâ aynı yükseklikte Zincir üzerinde mi? Öyleyse altındaki hiçbir şey değişmemiştir ve saklanan hiçbir ödeme yeniden düzenlenme yüzünden Zincir’den çıkarılmış olamaz. Bunun için tek bir RPC çağrısı gerekir.
2. Değilse genç ödemelerin saklanan blok hash’lerini, düğümünüzün o yükseklikteki hash’iyle karşılaştırın. Bloğu artık mevcut olmayan her ödeme yeniden madenciliği yapılmamış duruma döner ve onay sayısı yeniden başlar.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` blok hash’lerini sağlamaz; bu nedenle bunları Zebra üzerinden `getblockhash <height>` ile alın.

Bir yeniden düzenlenme, ödenmiş olarak işaretlediğiniz bir faturadaki ödemeyi düşürürse durumu sessizce değiştirmek yerine bir uyarı oluşturun. 30 onayla bunun gerçekleşmesi neredeyse imkânsız olmalıdır; ancak ürünler gönderildiyse bir kişinin durumdan haberdar olması gerekir.

## Edge durumları

| Ne olur? | İşleme motoru ne yapar? | Siz ne yaparsınız? |
|:--|:--|:--|
| Müşteri doğru tutarı öder | `confirming`, ardından gerekli onaylar alındığında `paid` | Ürünü gönderin |
| Müşteri tutarın bir kısmını öder | `underpaid`; süre dolana kadar kalan tutarı bekler | Kalan bakiyeyi gösterin ve aynı adresi kullanmaya devam edin |
| Kısmi ödeme yapılır, ardından faturanın süresi dolar | `expired`; kısmi tutar `refund_due` olarak kaydedilir | İade edin veya müşteriden yeni bir faturayla ödeme yapmasını isteyin |
| Müşteri iki kez ya da fazla ödeme yapar | `paid`; fazlalık `refund_due` olarak kaydedilir | Farkı iade edin |
| Ödeme, süresi dolduktan sonra gelir | Sayılmaz. `refund_due` olarak kaydedilir | İade edin veya manuel olarak kabul edin |
| Ödeme süre dolmadan görülür, ancak madenciliği daha sonra yapılır | Süresinde görüldüğü için sayılır | Hiçbir şey yapmayın |
| Müşteri ödeme yaptığında arka uç sisteminiz kapalıdır | `expiry_height` yüksekliğine kadar madenciliği yapılırsa sayılır | Hiçbir şey yapmayın |
| İşlemin madenciliği hiçbir zaman yapılmaz (süresi dolar veya çakışan başka bir işlem kazanır) | Zallet, `expired_unmined` bildirdiğinde veya işlem 240 blok boyunca madenciliği yapılmadan kaldığında sayım durur ve `payment.stuck` olayı oluşturulur | İnceleyin. İşlemin madenciliği daha sonra yapılırsa yeniden sayılır |
| Tek bir işlemde aynı faturaya birden fazla çıktı gönderilir | Toplanır | Hiçbir şey yapmayın |
| Para üstü veya turnike taşıma çıktıları | Yok sayılır | Hiçbir şey yapmayın |
| Yeniden düzenlenme, kesinleşmiş bir ödemeyi geri alır | Ödeme `confirming` veya `awaiting_payment` durumuna döner ve `payment_reversed` olayı oluşturulur | Başka bir şey göndermeden önce durumu inceleyin |

Daha az açık olan satırlar hakkında bazı ek bilgiler:

- **Madenciliği hiçbir zaman yapılmayan işlemler.** Madenciliği yapılmamış bir işlemin süresi, sona erme yüksekliğinde dolar. NU7 kullanıldığında ZIP 218, cüzdanların varsayılan sona erme farkını 40 bloktan 120 bloğa çıkarmasını önerir; bu süre hâlâ yaklaşık 50 dakikadır ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet, bu yükseklik geçene kadar madenciliği yapılmamış işlemi listelemeye devam eder ve ardından `expired_unmined` değerini ayarlar. Sona erme yüksekliğinin 0 olması, işlemin süresinin hiçbir zaman dolmayacağı anlamına gelir; bu nedenle Zallet hiçbir zaman uyarı vermez. Madenciliği yapılmamış ödemeler için kendi son tarihinizi belirleyin: İşleme motoru 240 bloktan sonra bir ödemeyi saymayı durdurur ve bir kişinin incelemesi için `payment.stuck` oluşturur.
- **Eksik satırlar.** Zallet, madenciliği yapılmamış işlemleri silmez; bu nedenle bir listelemede eksik olan ödeme genellikle, yeni işlemler gelirken sayfalar arasında yeri değişen bir satırdan kaynaklanan bir aksaklıktır. İşleme motoru, bir ödemeyi saymayı durdurmadan önce ikinci kez eksik olmasını bekler; bu yaklaşım, satırları gerçekten düşüren tarayıcılar için de uygundur.
- **Süreye dayalı son tarihler.** Geç ve erken olma durumu yalnızca saatinize göre değil, saatiniz ile Zincir birlikte değerlendirilerek belirlenir. Kapalı kalan bir sunucu, zamanında ödeme yapmış bir müşteriyi reddetmemelidir.

### İadeler

Korumalı bir ödeme, paranın nereden geldiğini göstermez; bu nedenle parayı kaynağına geri gönderemezsiniz. İade gerektiğinde bir iade adresi isteyin veya ödeme sırasında isteğe bağlı bir adres alın. Bazı cüzdanlar memo alanına yanıt adresi ekler; ancak bunun standart olduğuna dair bir güvence yoktur ve adresi gönderen kişi belirler. Para göndermeden önce kendi hesap sisteminiz üzerinden müşterinizden iade adresini doğrulayın.

## Mağazanıza bildirin

Eşitleme sırasında mağazanızın API’sini çağırmayın. Durum değişikliğiyle aynı işlem içinde olayları bir giden kutusu tablosuna yazın, ardından bunları ayrı olarak iletin:

- **En az bir kez teslimat.** Süreciniz, başarılı bir gönderim ile olayı teslim edildi olarak işaretleme arasında çökerse olay yeniden gönderilir. Alıcılar, daha önce işledikleri bir olay kimliğini yok saymalıdır.
- **Üstel beklemeyle yeniden deneyin.** Bir saat boyunca kapalı kalan mağaza, ödemeleri kaybetmemelidir.
- **Her isteği imzalayın.** Zaman damgası ve gövdenin tam içeriği üzerinden bir HMAC hesaplayın ve alıcının eski zaman damgalarını reddetmesini sağlayın. Bu, sahte ve yeniden oynatılan web kancalarını engeller.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

İşleme motoru `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` ve `payment.stuck` olaylarını oluşturur. Her olayda faturanın tutarları zatoshi dizeleri olarak yer alır.

## Görüntüleme anahtarlarını ve cüzdan dosyalarını yönetin

Görüntüleme anahtarı parayı taşıyamaz, ancak bir hesaba ulaşan her şeyi kalıcı olarak gösterir. Bu anahtarı müşteri verileri gibi koruyun.

- **Mümkün olan en kısıtlı anahtarı kullanın.** Gelen görüntüleme anahtarı (UIVK), adreslerinize gelen ödemeleri gösterir. Tam görüntüleme anahtarı (UFVK) ise para üstünüzü ve gönderdiğiniz her şeyi de gösterir ([ZIP 316](https://zips.z.cash/zip-0316)). Ödeme algılama yalnızca gelen ödemeleri gerektirir. [Görüntüleme anahtarları](/zcash-tech/viewing-keys), her anahtarın neleri gösterdiğini açıklar.
- **`wallet.db` öğesini koruyun.** Zallet, görüntüleme anahtarlarını, adresleri ve işlem geçmişini şifrelenmemiş olarak saklar. Dosya izinlerini kısıtlayın, diski şifreleyin ve Zallet çalışırken dosyayı kopyalamak yerine `zallet backup` ile yedek alın. Yedekleri de şifreleyin.
- **Anahtarları diğer her şeyden ayrı tutun.** Görüntüleme anahtarını asla tarayıcıya göndermeyin; günlüklerden, hata izleyicilerinden, analiz sistemlerinden ve destek taleplerinden de uzak tutun. Ödeme kayıtlarını da aynı özenle koruyun: Bir sipariş kimliğinin yanındaki adres, kimin ne kadar ödediğini açıkça gösterir.
- **Hesap sınırlarını bilinçli olarak belirleyin.** Bir hesabın görüntüleme anahtarına sahip olan herkes, o hesaptaki her adrese yapılan tüm ödemeleri görebilir. Bir denetçinin veya iş ortağının yalnızca bir mağazayı görmesi gerekiyorsa o mağazaya ayrı bir hesap verin. [Korumalı ödemeleri algılama](/zcash-tech/detecting-shielded-payments), her tasarımın maliyetini açıklar.
- **Bir sızıntı olması ihtimaline karşı plan yapın.** Görüntüleme anahtarı iptal edilemez. Bir anahtar sızarsa yeni bir hesap oluşturun, yeni faturaları bu hesaptan düzenleyin ve eski hesaptaki fonları aktarın. Eski hesabın aldığı her şey, anahtara sahip olanlar tarafından görünmeye devam eder.
- **Başka kimlerin anahtara sahip olduğunu bilin.** Görüntüleme anahtarınızı elinde tutan barındırılan bir ödeme işlemcisi de ödemelerinizi görür. Kendi düğümünüzü çalıştırmamanın bedeli budur.

## Üretim kontrol listesi

- [ ] Zebra ve Zallet desteklenen sürümlerde; Zebra için destek sonu durdurma yüksekliğinden önce uyarı verilir
- [ ] RPC, localhost’a veya özel bir ağa bağlanır; kimlik bilgileri `zallet add-rpc-user` kaynağından alınır
- [ ] Her fatura için yalnızca bir Orchard adresi kullanılır, dizin kaydedilir ve sipariş kimlikleri benzersiz olur
- [ ] Tutarlar, web kancaları da dâhil olmak üzere her yerde tam sayı zatoshi olarak kaydedilir
- [ ] Algılama `z_listtransactions` aracılığıyla yapılır ve `getwalletstatus` koşuluna bağlanır
- [ ] Onay sayısı sipariş değerine göre belirlenir. Sıfır onayda hiçbir ürün gönderilmez
- [ ] Blok özetleri kaydedilir ve kendi düğümünüze göre doğrulanır
- [ ] Kısmi, yinelenen, geç ve süresi dolmuş ödemeler için geri ödeme akışı
- [ ] Web kancaları imzalanır, yeniden denenir ve etkinlik kimliğine göre yinelenenlerden arındırılır
- [ ] Harcama anahtarları ödeme sunucusundan ayrı tutulur; cüzdan veritabanı ve yedekleri korunur
- [ ] Madenciliği yapılmadan kalan ödemeler için bir son tarih
- [ ] Şu durumlar için uyarılar: eşitlemenin birkaç dakikadan uzun süre atlanması, düğümün durması veya geride kalması, `payment_reversed`, `payment.stuck`, vadesi gelen geri ödemeler
- [ ] Gerçek sipariş almaya başlamadan önce testnet’te bir test ödemesi ve Mainnet’te küçük tutarlı bir ödeme

## Test edin

Yardımcı kod, bağımlılık gerektirmeden Node.js 24 üzerinde çalışır: `npm test`. Test paketi, blokları madencilikle çıkarabilen ve yeniden düzenleyebilen sahte bir Zincir ile Zallet gibi Zincir’den veri okuyan sahte bir cüzdan kullanır. Uç durumlar tablosundaki her satırı; ayrıca sığ ve derin yeniden düzenlemeleri, geciken veya başka bir dalda kalan bir cüzdanı, tutarsız listelemeleri, madenciliği yapılmadan kalan ödemeleri, yinelenen RPC satırlarını, eşzamanlı ödemeleri ve web kancalarının yeniden denenmesini tekrar oynatır. Testlerin kendisini denetlemek için altyapıdaki her güvenlik önlemi sırayla devre dışı bırakıldı ve bu değişikliklerin her biri en az bir testin başarısız olmasına yol açtı.

Zallet bağdaştırıcısı, Zallet v0.1.0-beta.5 kaynak kodundaki yanıt biçimleriyle yanıt veren yerel bir HTTP sunucusuna karşı test edilir. Bu, canlı bir cüzdanı değil, ayrıştırma ve filtrelemeyi denetler. Canlıya geçmeden önce hizmeti testnet’te Zallet ile çalıştırın ve gerçek ödemeler gönderin: tam tutarlı, kısmi, yinelenen ve geç bir ödeme.

## İlgili sayfalar

- [Korumalı ödemeleri algılama](/zcash-tech/detecting-shielded-payments): deneme amaçlı şifre çözmenin nasıl çalıştığı, taramanın maliyeti ve hesap tasarımının nasıl seçileceği
- [Zallet](/zcash-tech/zallet) ve [Zallet hızlı başvuru kılavuzu](/using-zcash/zallet-quick-reference-guide)
- [Geçiş kılavuzu: zcashd sürümünden Zebrad sürümüne ve Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Görüntüleme anahtarları](/zcash-tech/viewing-keys)
- [Ödeme isteği URI’leri](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [turnike](/zcash-tech/the-turnstile) ve [NU8](/zcash-tech/nu8)
- [BTCPay Server Zcash eklentisi](/guides/btcpayserver-zcash-plugin) ve [ödeme işlemcileri](/using-zcash/payment-processors); bunu kendiniz geliştirmek istemiyorsanız

## Kaynaklar

- [ZIP 203: işlem süresinin dolması](https://zips.z.cash/zip-0203)
- [ZIP 218: 25 saniyelik blok hedef aralığı](https://zips.z.cash/zip-0218)
- [ZIP 219: Sapling Zincir değer havuzuna](https://zips.z.cash/zip-0219) yeni değer eklenmesinin devre dışı bırakılması
- [ZIP 315: cüzdan uygulamaları için en iyi uygulamalar](https://zips.z.cash/zip-0315)
- [ZIP 302: standartlaştırılmış memo alanı biçimi](https://zips.z.cash/zip-0302)
- [ZIP 316: birleşik adresler ve birleşik görüntüleme anahtarları](https://zips.z.cash/zip-0316)
- [ZIP 317: orantılı transfer ücret mekanizması](https://zips.z.cash/zip-0317)
- [ZIP 318: Orchard sürümünden Ironwood sürümüne geçiş](https://zips.z.cash/zip-0318)
- [ZIP 321: ödeme isteği URI’leri](https://zips.z.cash/zip-0321)
- [ZIP 326: NU6.3 sürümünün cüzdanlar üzerindeki sonuçları](https://zips.z.cash/zip-0326)
- [ZIP 2005: Ironwood kuantum kurtarılabilirliği](https://zips.z.cash/zip-2005)
- [Zallet kaynak kodu](https://github.com/zcash/zallet) ve [Zallet kitabı](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
