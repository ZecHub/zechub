<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# FROST 2/3 Emanet

Emanet, birbirine güvenmeyen iki kişinin alışveriş yapmasını sağlar: Alıcının parası, anlaşma tamamlanana kadar kilitlenir ve tarafsız bir üçüncü kişi anlaşmazlıkları çözüme kavuşturur. [FROST](FROST.md) ile bu, Zcash üzerinde sıradan bir korumalı işlem olarak çalışır.

## Kurulum

Alıcı, satıcı ve hakem, 3'te 2 eşiğine sahip bir FROST grubu oluşturur. Her biri harcamayı yetkilendiren anahtarın bir payını tutar; hiç kimse anahtarın tamamına sahip değildir. Grubun adresi normal bir korumalı adrestir ve buraya gönderilen yeni fonlar, NU6'den beri etkin olan [Ironwood](Ironwood.md) havuzuna ulaşır.3. Orchard havuzu artık yeni değer kabul etmez ([ZIP 258](https://zips.z.cash/zip-0258)). Alıcı, Ironwood destekleyen bir cüzdandan adrese ödeme yapar.

FROST yalnızca harcamayı yetkilendiren anahtarı böler ([ZIP 312](https://zips.z.cash/zip-0312)). Adresin arkasındaki diğer anahtar parçaları, `nk` ve `rivk`, bölünmez. [ZIP 2005](https://zips.z.cash/zip-2005), grubun gizlice bir `sk` üzerinde anlaşmasını ve bu anahtarları bundan türetmesini öngörür; bu, Ironwood'in kuantum kurtarma yolunu da korur. Böylece hakem de dahil her üye, emanete ait görüntüleme anahtarının tamamını tutar.

Bir payın ve görüntüleme anahtarının yalnızca tek bir anlaşmayı açığa çıkarması veya bu anlaşmanın fonlarını taşıması için her anlaşmada yeni bir grup ve adres kullanın.

## Ödeme yapmanın üç yolu

| Durum | Kim imzalar | Sonuç |
|---|---|---|
| Anlaşma sorunsuz ilerler | alıcı + satıcı | satıcıya ödeme yapılır; hakemin imza atması gerekmez |
| Anlaşmazlık, satıcı teslim etmedi | alıcı + hakem | alıcıya geri ödeme yapılır |
| Anlaşmazlık, teslimat kanıtlandı | satıcı + hakem | satıcıya ödeme yapılır |

Hakem de dahil hiçbir taraf fonları tek başına taşıyamaz.

## Her taraf ne görür?

- **Alıcı ve satıcı:** Emanete ait görüntüleme anahtarının tamamı sayesinde yatırılan tutarı, varsa buna eklenmiş memo'yu, bakiyeyi ve yapılan ödemeyi görürler. Ayrıca imzalamaları istenen işlemi de (PCZT) görürler.
- **Hakem:** Aynı bilgileri görür. Görüntüleme anahtarı, anlaşmazlık olmasa bile yatırılan tutarı, varsa memo'yu, bakiyeyi ve yapılan ödemeyi gösterir. Anlaşmazlık durumunda tarafların göndermeyi seçtiği kanıtları da görür. Emanet adresi yeni olduğundan ve yalnızca tek bir anlaşmada kullanıldığından, tarafların diğer fonları hakkında hiçbir şey görmez.
- **Zincir:** Bir korumalı yatırma ve bir korumalı ödeme görür. FROST imzası, sıradan bir tek imzalı harcama yetkilendirme imzası olarak doğrulanır; dolayısıyla Zincir, bunun bir emanet olduğunu veya anlaşmazlık yaşandığını göstermez. Alıcı Orchard fonlarından ödeme yaparsa, Ironwood havuzuna geçen tutar herkese açık olur ([ZIP 318](https://zips.z.cash/zip-0318), taslak; [ZecHub: Ironwood](Ironwood.md)).

## Hakem ne zaman imzalar?

Yalnızca bir anlaşmazlıktan sonra ve yalnızca karara bağladığı ödemeyi. Payını serbest bırakmadan önce dikkatli bir imzacı, imzalaması istenen özeti tek başına değil, işlemin kendisini denetler:

1. PCZT üzerinden imza özetini yeniden hesaplar ve yalnızca bu özeti imzalar. ZIP 312, imzacıların özetin işlemle eşleştiğini denetlemesini şart koşar.
2. Anlaşılan adrese tam olarak üzerinde anlaşılan tutar gider.
3. Ücret, bu işlem için [ZIP 317](https://zips.z.cash/zip-0317) geleneksel ücrettir.
4. Harcanan her note, emanet adresine aittir.
5. Emanet adresine geri dönen bozuk para dışında başka çıktı yoktur.
6. İşlemin bir sona erme yüksekliği vardır; böylece imzalanıp hiç madenciliği yapılmayan işlem geçerliliğini yitirir.

Bunun dışındaki her şeyi reddeder. Zcash Foundation'ın `frost-client` aracı, imzacıya yalnızca onaylayacağı onaltılık kodlanmış mesajı gösterir ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)); bu nedenle bu denetimler, PCZT dosyasını okuyabilen bir araç gerektirir.

İsteğe bağlı olarak hakem kararını (kime, ne kadar ödeme yapılacağını ve nedenini) imzalayıp yalnızca alıcıya ve satıcıya gönderebilir. Ödeme memo'su kararın özetini içerirse kazanan, daha sonra kararı işlemle ilişkilendirebilir. Kararı yayımlamak varsayılan tercih değildir; çünkü herkese açık bir karar, anlaşmazlık yaşandığını gösterir.

## Bilinmesi gereken sınırlamalar

- **Gizli iş birliği:** herhangi iki imza sahibi fonları istedikleri yere gönderebilir. Arabulucu ve taraflardan biri diğerini aldatabilir. Kaybedecek bir şeyi olan bir arabulucu seçin ve bu güven düzeyi için anlaşmaları yeterince küçük tutun.
- **Anahtar üretimi:** mümkün olduğunda dağıtık anahtar üretimi (distributed key generation, DKG) kullanın. Güvenilir bir dağıtıcı kullanıldığında, dağıtıcı tüm payları görür.
- **Canlılık:** iki taraf ortadan kaybolursa fonlar kilitli kalır. Korumalı note’ların betikleri yoktur; bu nedenle “N numaralı bloktan sonra yalnızca alıcı harcayabilir” gibi bir zaman kilitli iade mekanizması da yoktur. Bir işlemin sona erme yüksekliği ([ZIP 203](https://zips.z.cash/zip-0203)), yalnızca kazılmamış bir işlemi o yükseklikten sonra geçersiz kılar; fonları hiçbir zaman geri göndermez. Kilit zamanı da işe yaramaz: yalnızca şeffaf girdilerin sıra numaraları üzerinden bağlayıcılık sağlar; dolayısıyla şeffaf girdisi olmayan bir işlem, kilit zamanı ne olursa olsun kesindir ([zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) içindeki `IsFinalTx` ve [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152) içindeki `Transaction::lock_time` konularına bakın).
- **Yedekler:** her taraf anahtar payını, grubun genel anahtar paketini ve görüntüleme anahtarı verilerini yedekler: ZIP 2005 altındaki `sk` veya en azından tam görüntüleme anahtarı (`ak`, `nk`, `rivk`). Genel anahtar paketi yalnızca grup anahtarını ve imza sahiplerinin doğrulama paylarını içerir. `nk` ve `rivk` bu paketten yeniden oluşturulamaz; bunlar olmadan hiç kimse emanet hesabının note’larını bulamaz veya harcayamaz. Tam görüntüleme anahtarı bugün note’ları bulup harcamak için yeterlidir, ancak `sk` (veya `qsk`) gerektiren ZIP 2005 kuantum kurtarma yolunu korumaz. Görüntüleme anahtarınız `zcash-sign` üzerinden geliyorsa (aşağıdaki predgeAI demosundaki gibi), grup anahtarından yeniden hesaplanamaz; bu nedenle yedekleyin. Pay onarma, komut satırı araçlarının değil, FROST kitaplıklarının Zcash Foundation özelliğidir: `frost-core`, iki imza sahibinin üçüncü bir imza sahibinin kayıp payını yeniden oluşturmasına yardım ettiği bir [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) sunar ve araçların kullandığı `reddsa` içindeki RedPallas şifre takımı da bunu destekler ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` ve `zcash-sign` için böyle bir komut yoktur. İki payı kaybetmek, fonların kaybedilmesi demektir.

## Uygulamalar

- **[Zcash Foundation FROST araçları](https://github.com/ZcashFoundation/frost-tools)** (MIT veya Apache-2.0): Demo amaçlı komut satırı araçları: anahtar üretimi ve imzalama için `frost-client`, katılımcılar arasında mesajları aktarmak için `frostd` ve bir Orchard ya da Ironwood PCZT işlemine FROST imzası eklemek için `zcash-sign`. Ironwood (v6) imzalama özelliği [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593) içinde eklendi. Bugünkü testnet gibi NU7'in etkin olduğu bir ağda, `main`'den ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) alınan `zcash-sign` imza atamaz; sabitlenmiş bağımlılıkları NU7 konsensüs dalı kimliğini bilmez ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Aşağıdaki predgeAI demosu, testnet'te bu commit'in yanı sıra librustzcash'in kullandığı `zcash-devtool` sürümüne geçen bir [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) ile imza atar (`eb38d7a`). Bu derlemede yalnızca `sign` çalışır; bu nedenle anahtarları yamalanmamış `zcash-sign` sürümünden gelir. Not: `zcash-sign`'in mevcut anahtar üretimi ZIP 2005 (`use_qsk`) anahtarları üretmez; bu anahtarlarla alınan note'lar kuantum kurtarma yolunu kaybeder: Görüntüleme anahtarını Orchard'in [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) kurucusuyla oluşturur (bkz. [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): Ironwood için, ZIP 2005 anahtarları kullanan ve PCZT işleminin kendisini denetleyen bir eş imzacıya sahip prototip bir FROST 2/3 imzacısı. [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7) ile başlatılan bir [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) ve [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9) ile eklenen [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) içerir: Diğer eş imzacıların bozulmuş PCZT'leri reddettiklerini sınamak için benimseyebileceği taslak bir biçim. Şimdiye kadar yalnızca frost-zec'in kendi durumları birleştirildi. Prototip: Anahtar payları ve `sk` şifrelenmeden saklanır; bu nedenle yalnızca küçük tutarlar için uygundur. Açıklama: frost-zec, Khadim (OpenPGP-Wallet) tarafından yazılıp sürdürülür. Aşağıdaki predgeAI demosunu çalıştıran Predge, bunun yazarı değildir; yazarı, kurcalama durumları için Predge'ı bakım sorumlusu olarak listelemiştir ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)) ve Predge onlar için bir durum hazırlamaktadır.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): İmzalı hakem kararları ve bir örnek mesaj aktarımı kullanan bu 2/3 emanetinin, güvenilir aracıya dayalı testnet demosu. Demodaki hakem Predge tarafından çalıştırılır. Gerçek fonlar için kullanmayın.

## İleri okuma

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST ve Eşikli Saklama](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: Harcama Yetkilendirme Çoklu İmzaları için FROST](https://zips.z.cash/zip-0312)
- [ZIP 2005: Kuantum KurtarılabilirliğiIronwood](https://zips.z.cash/zip-2005) (FROST ile Kullanım bölümü)
- [Zcash Foundation FROST kitabı: Teknik ayrıntılarZcash (anahtar türetme ve yedekler)](https://frost.zfnd.org/zcash/technical-details.html)
