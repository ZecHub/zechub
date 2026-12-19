<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Görüntüleme Anahtarları

Korumalı adresler, Zcash blokzincirinde olabildiğince az bilgi açığa çıkararak işlem yapmanızı sağlar. Peki, sahip olduklarınızı ya da gönderdiklerinizi belirli bir tarafa göstermeniz *gerektiğinde* ne olur? Görüntüleme anahtarı, harcama yetkisi vermeden okuma erişimi sağlar. Görüntüleme anahtarları Sprout için zaten mevcuttu; Sapling, alınan bir note’un harcanıp harcanmadığını tespit etme gibi özellikler ekledi. [ZIP 310](https://zips.z.cash/zip-0310), Sapling görüntüleme anahtarlarının güvenlik özelliklerini belgeleyen bilgilendirici bir taslaktır; görüntüleme anahtarlarını kullanıma sunan yükseltme değildir.

Görüntüleme anahtarı, seçici açıklama (selective disclosure) aracıdır: Kimin ne göreceğini siz seçersiniz ve bunu yapmak için harcama yetkisini asla devretmezsiniz.

## Kısaca

- Görüntüleme anahtarı, korumalı bir hesaba **salt okunur** erişim sağlar. Anahtarı elinde bulunduran kişi hareketleri görebilir, ancak asla harcama yapamaz.
- Tam bir anahtar (UFVK), gelen ve giden işlemleri gösterir. Gelen anahtar (UIVK) yalnızca gelen işlemleri gösterir.
- Birine verdiğiniz anahtarı geri alamazsınız. Soruyu yanıtlayan en kısıtlı anahtarı paylaşın.
- [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 veya daha yenisi) ve Zkool gibi cüzdanlardaki yalnızca görüntüleme amaçlı hesaplarla anahtarları dışa ve içe aktarabilirsiniz. Güncel destek için [Cüzdanlar](/using-zcash/wallets) sayfasına bakın.

---

## Neden görüntüleme anahtarı kullanılır?

Electric Coin Company’ın bu konudaki yazısı, en sık karşılaşılan durumları açıklıyor; bunlar bugün de yaygın olan durumlardır:

- **Para yatırma işlemlerini takip eden bir borsa.** Borsa, korumalı bir adrese yapılan müşteri yatırımlarını tespit edebilmek için gelen görüntüleme anahtarını internete bağlı bir tespit düğümüne yükler; harcama anahtarı ise ağa hiç bağlanmayan donanımda kalır.
- **Varlıklarını kanıtlayan bir saklama hizmeti.** Saklama hizmeti, korumalı her adres için denetçiye tam bir görüntüleme anahtarı verir. Denetçi bu bakiyeleri kontrol edebilir, söz konusu adreslere yapılan ve adreslerden gönderilen geçmiş hareketleri inceleyebilir; başka hiçbir şey yapamaz.
- **Bir karşı taraf için durum tespiti.** Bir borsanın gelişmiş durum tespiti kapsamında müşterisinin korumalı geçmişini incelemesi gerektiğinde, fonları istemek yerine görüntüleme anahtarını talep edebilir.

## Görüntüleme anahtarı neleri gösterir, neleri göstermez?

Birden fazla anahtar türü vardır ve aralarındaki fark, ne kadar bilgi açığa çıkaracağınızı belirler.

| Anahtar | Önek | Sağladığı erişim |
|---|---|---|
| Birleşik tam görüntüleme anahtarı (UFVK) | `uview…` | Hesaptaki her havuz için gelen **ve** giden işlemleri gösterir |
| Birleşik gelen görüntüleme anahtarı (UIVK) | `uivk…` | Hesaptaki her havuz için yalnızca gelen işlemleri gösterir |
| Sapling genişletilmiş tam görüntüleme anahtarı | `zxviews…` | Anahtarın adreslerine ait gelen ve giden Sapling hareketlerini gösterir |

Bunların hiçbiri harcama yapamaz. Önemli olan açıdan hepsi kalıcıdır: Birine verdiğiniz anahtarı geri alamazsınız; yalnızca fonları diğer tarafın anahtarlarına sahip olmadığı bir hesaba taşıyarak anahtarın işlevsiz kalmasını sağlayabilirsiniz.

Bir şeyi paylaşmadan önce bilmeniz gereken bir bilgi ifşa tuzağı var.

**Gelen, kısıtlı olduğu anlamına gelmez.** Birleşik gelen görüntüleme anahtarı, sorulan tek bir adresle değil, hesabın tamamıyla sınırlıdır. Tek bir Sapling adresi için UIVK dışa aktarmak, yine de o hesaptaki her havuzda gelen hareketleri görme yetkisi verir; dolayısıyla anahtarın adında belirtilen adresten daha fazlasını açığa çıkarır. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) bunu açıkça belirtir.

## Ironwood sonrasında görüntüleme anahtarları

NU6.3, Ironwood korumalı havuzunu kullanıma sundu ve Orchard havuzunu yalnızca harcamaya açık hâle getirdi; bu nedenle fonlar zamanla birinden diğerine taşınır. Yükseltmenin kendisi hakkında bilgi için [Ironwood](/zcash-tech/ironwood) ve [Turnike](/zcash-tech/the-turnstile) sayfalarına bakın.

**Ironwood öncesinde verilen görüntüleme anahtarı, geçişten sonra da çalışmaya devam eder.** ZIP 326, bir alıcının ve ona karşılık gelen gelen görüntüleme anahtarının havuzla değil, Orchard *protokolüyle* sınırlı olduğunu belirtir: Aynı gelen görüntüleme anahtarı hem Orchard havuzundaki hem de Ironwood havuzundaki note şifreli metinlerini deneme amaçlı çözer. Zallet de bunu böyle uygular; Ironwood note’larının Orchard biçiminde olduğunu ve Ironwood note şifreleme alanı kapsamında, hesabın Orchard görüntüleme anahtarlarıyla deneme amaçlı çözüldüğünü belirtir.

Anahtarı elinde bulunduran veya veren herkes için üç sonuç:

1. **Bakiyeler havuzlar arasında hareket eder ve görüntüleyici bunu görür.** [ZIP 318](https://zips.z.cash/zip-0318), geçişi rastgele bir zamanlamayla yayımlanan, küçük ve bilinçli olarak standartlaştırılmış Orchard’dan Ironwood’e işlemler dizisi olarak tanımlar. Her işlem bir Orchard note harcar ve standart bir değerde bir Ironwood çıktısı üretir. Görüntüleme anahtarıyla izleme yapan bir denetçi, varlıkların tek seferde değil, zaman içinde adım adım bir havuzdan diğerine geçtiğini görür. Bir cüzdan, görüntüleme anahtarlarını kullanarak kendi geçiş sürecini Zincir verilerinden yeniden oluşturabilir.
2. **Her geçiş adımı, taşınan değeri açığa çıkarır.** Bu, turnikeden geçmenin doğasında vardır ve geçişi denetlenebilir kılan da budur. Bakiyeyi standart değerlere bölmek, tek bir işlemin Orchard havuz bakiyesinin tamamını açığa çıkarmasını önler.
3. **Ironwood sonrasında oluşturulan hesaplar anahtarlarını farklı biçimde türetebilir.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Kuantum Kurtarılabilirliği), gelen, giden ve çeşitlendirici anahtarların türetilme biçimini değiştiren bir `use_qsk` bayrağı ekler; bu nedenle `use_qsk = true` anahtarları gerçekten farklı anahtarlardır. Bayrak, bir note’un kuantumla kurtarılabilir olup olmadığını belirlemez: Tüm Ironwood havuzu note’ları kuantumla kurtarılabilir, Orchard havuzu note’ları ise değildir. Bir seed’den geri yükleme yapan cüzdan değeri bilmediği için her iki seçeneği de denemek zorundadır. ZIP 326, bayrağın hesap genelinde aynı olmasını şart koşar ve Mainnet’te NU6.3 etkinleşmeden önce `use_qsk = true` anahtarlarının oluşturulmasını yasaklar. Bu nedenle Ironwood öncesinde mevcut olan bir hesaptan dışa aktarılan anahtar bir `use_qsk = false` anahtarıdır ve o hesap için doğru olmaya devam eder. Bir hesaptan dışa aktarılan anahtarın başka bir hesabı tanımladığını varsaymayın.

## Görüntüleme anahtarları ve donanım cüzdanları

Çevrimdışı imzalama da aynı ayrıma dayanır. Donanım cüzdanı, bir görüntüleme anahtarını (UFVK’yı veya Ledger üzerindeki bir Orchard FVK’yı) yardımcı uygulamaya aktarır; uygulama da bu anahtarı hesabı izlemek ve işlem hazırlamak için kullanır. Harcama anahtarı cihazda kalır. Yardımcı uygulama korumalı hareketlerinizin tamamını görebilir; bu nedenle ona, anahtarı elinde bulunduran herhangi biri gibi davranın. [Korumalı Çevrimdışı İmzalama](/zcash-tech/shielded-cold-signing) sayfasına bakın.

## Görüntüleme anahtarını dışa aktarma

### Zallet

[Zallet](https://github.com/zcash/zallet), zcashd içindeki cüzdanın yerini alan tam düğüm cüzdanıdır. Görüntüleme anahtarlarını dışa ve içe aktarma özelliği **v0.1.0-beta.2 (28 Temmuz 2026)** sürümünde geldi; bu nedenle önce sürümünüzü kontrol edin. Daha eski sürümlerde bu yöntemler yoktur. Yöntem adından sonraki her bağımsız değişken geçerli JSON olmalıdır; yani dizge değerlerinin kendi çift tırnakları bulunmalıdır. [Zallet Hızlı Başvuru Kılavuzu](/using-zcash/zallet-quick-reference-guide) genel komut biçimini açıklar.

Cüzdanın elinde bulunanları listeleyin:

```bash
zallet rpc listaddresses
```

Birleşik bir adres vererek hesabın birleşik tam görüntüleme anahtarını dışa aktarın:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

İsteğe bağlı `ivk` bağımsız değişkenini kullanarak bunun yerine hesabın birleşik gelen görüntüleme anahtarını dışa aktarın:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Sapling adresi vermek, eski zcashd davranışıyla uyumlu olarak o hesaba ait Sapling genişletilmiş tam görüntüleme anahtarını (`zxviews…`) döndürür. Belgelenmiş iki kısıtlama vardır: Sprout adresleri reddedilir ve cüzdan anahtarı yeniden oluşturamadığı için, yalnızca görüntüleme amaçlı olarak içe aktarılmış bir hesaptan Sapling genişletilmiş tam görüntüleme anahtarı dışa aktarılamaz. `ivk` biçimi, yalnızca görüntüleme amaçlı içe aktarılmış hesaplarda çalışır.

### Görüntüleme anahtarlarını kendi arayüzünden dışa aktaran cüzdanlar

[Cüzdanlar](/using-zcash/wallets) sayfasında her cüzdan için görüntüleme anahtarı desteği ve Ironwood hazırlık durumu yer alır. Yazım sırasında hem görüntüleme anahtarı desteği hem de **Ironwood: Hazır** olarak listelenen cüzdanlar arasında ZODL, Zingo!, Zkool, Cake, Zallet, zecd ve Nozy bulunuyor. Hazırlık durumu değişebileceğinden, herhangi bir cüzdana güvenmeden önce bu sayfayı kontrol edin.

## Görüntüleme anahtarını yalnızca görüntüleme amaçlı hesap olarak içe aktarma

### Zkool

[Zkool](https://github.com/hhanh00/zkool2), birleşik anahtarların yanı sıra eski anahtarları da kabul ettiği için burada en esnek seçenektir. README dosyasında, zcashd’ten dışa aktarılan eski korumalı genişletilmiş anahtarların yanı sıra **birleşik görüntüleme anahtarı** veya **Sapling genişletilmiş görüntüleme anahtarı** ile oluşturulan yalnızca görüntüleme amaçlı hesaplar belgelenmiştir. Yeni bir hesap ekleyin, yalnızca görüntüleme seçeneğini belirleyin ve `uview…` veya `zxviews…` anahtarını yapıştırın. Hesap daha sonra eşitlenir ve harcama yetkisi olmadan bakiyeleri ve geçmişi gösterir.

Ironwood protokol desteği ve Orchard’dan Ironwood’e geçiş, Zkool 6.24.0 (20 Temmuz 2026) sürümünde kullanıma sunuldu; 6.26.1 (2 Ağustos 2026) sürümünde ise bellek havuzundaki Ironwood işlem tespiti düzeltildi. NU7 Mainnet’te etkinleştiğinden (blok 3.543.405), [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Ekim 2026) veya daha yenisini çalıştırın: Bu, [zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388) kapsamında NU7 Mainnet etkinleştirme yüksekliğiyle oluşturulan ilk Zkool sürümüdür.

6.35.0 sürümü **birleşik gelen görüntüleme anahtarlarını** da kabul eder. Herhangi bir anahtarın girildiği yere bir `uivk…` anahtarı yapıştırın; Zkool, gelen işlemlerle sınırlı bir hesap oluşturur. Bu hesap, memo’lar dâhil, özgün hesabın aldığı işlemleri gösterir; gönderdiği hiçbir şeyi göstermez ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Gelen anahtar harcamaları göremez; bu nedenle hesabın bakiyesi kalan tutarı değil, alınan toplamı gösterir ve hesaptan harcama yapılamaz. Zkool bir hesabın UIVK’sını da dışa aktarabilir ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

İkinci bağımsız değişken, yeniden tarama ilkesidir: `"whenkeyisnew"` (varsayılan), `"yes"` veya `"no"`. Üçüncü bağımsız değişken, yeniden taramanın başlayacağı blok yüksekliğidir. Zallet, anahtarı yalnızca görüntüleme amaçlı bir hesap olarak içe aktarır ve harcama yetkisi olmaksızın bu adreslere ait gelen ve giden işlemleri takip eder.

**Zallet yalnızca Sapling genişletilmiş tam görüntüleme anahtarlarını içe aktarır.** Dışa aktarabilmesine rağmen birleşik tam görüntüleme anahtarını (unified full viewing key) `uview…` içe aktarmaz. Birleşik bir hesabın tamamına salt okunur erişim sağlamak için UFVK’yi Zallet dışa aktarın ve Zkool gibi birleşik anahtarları kabul eden bir cüzdana aktarın.

İçe aktarılmış bir anahtarı işlem kimliklerini, ücretleri ve memoları içeren tam bir işlem geçmişi dosyasına dönüştürmek için [Viewing Key](/guides/viewing-key-transaction-export)’dan İşlem Geçmişini Dışa Aktarma bölümüne bakın.

## Neler değişti ve artık aramamanız gerekenler

Bu sayfanın eski bir sürümünü veya çevirisini izlediyseniz, üç yöntem artık çalışmıyor.

- **`zcash-cli z_exportviewingkey` ve `z_importviewingkey`.** zcashd, 18 Temmuz 2026’da destek sonu nedeniyle durduruldu ve artık çalışmıyor. Aynı adlı Zallet yöntemleri onun yerini aldı; [geçiş kılavuzuna](/guides/migration-guide-zcashd-to-zebrad-zallet) bakın.
- **Ywallet kılavuzu.** Ywallet artık güncelleme almıyor; yerini aynı anahtar aralığını kabul eden Zkool aldı. Cüzdanlar sayfasında Ywallet için **Ironwood: Hazır Değil** yazıyor; bu nedenle kullanıcıları bunun yerine Zkool sayfasına yönlendirin.
- **zcashblockexplorer.com/vk.** Hizmet, geçersiz bir sertifikayla HTTP 503 hatası döndürüyor ve yerine başka bir şey konmadan kaldırıldı. Görüntüleme anahtarını bir web sitesine yapıştırmak, tüm işlem geçmişinizi o siteyi işleten kişiye verir. Bu, eski sayfadaki üç seçenek arasında zaten en zayıf olanıydı. Anahtarı bunun yerine kendi çalıştırdığınız bir cüzdana aktarın.

## Görsel / Benzetme

### Denetçinin penceresi

Korumalı bir hesabı, bankadaki bir kiralık kasa odası gibi düşünün:

- **Harcama anahtarı**, odanın anahtarıdır. Anahtarı elinde bulunduran kişi kutuları açıp içeriklerini alabilir.
- **Görüntüleme anahtarı**, denetçinin odayı görebildiği penceredir. Denetçi içeri giren ve çıkan her kutuyu izleyebilir, etiketleri okuyabilir ve kayıt tutabilir; ancak pencerede açma kolu yoktur. İçerideki hiçbir şey, pencereden bakan kişi tarafından hareket ettirilemez.

### Pencerenin gösteremedikleri

Pencere dış dünyaya değil, odaya bakar. İzlenen hesabın korumalı hareketlerini gösterir; izleyiciyi blokzincirin tamamını gözlemleyen birine dönüştürmez ve hesabın hareketlerini başkalarının korumasız geçmişiyle ilişkilendirmesine izin vermez. Pencere hesap düzeyinde kurulduğundan, birine tek bir kiralık kasa için (tek bir adres için) gözetleme deliği vermek bile odanın tamamındaki gelen işlemleri görmesini sağlar. En kısıtlı anahtar kuralının var olmasının nedeni tam da budur.

## Derinlemesine İnceleme

### Deneme amaçlı şifre çözme: Görüntüleme nasıl çalışır?

Her korumalı işlem, note’larının açık metinlerini amaçlanan alıcı için şifreler. Görüntüleme anahtarını elinde bulunduran bir cüzdan **deneme amaçlı şifre çözme** yapar: Zincirde bulduğu her işlemde, note şifreli metinlerini anahtarla çözmeye çalışır. Eşleşen sonuçlar note’un değerini, alıcı çeşitlendiricisini ve memo’yu gösterir. Eşleşme bulunmaması da eşleşme bulunması kadar maliyetlidir; çünkü pahalı olan adım, anahtar anlaşması, cüzdan note’un kendisine ait olup olmadığını anlayamadan gerçekleşir. Bu nedenle bir cüzdanın izlediği her anahtarla tarama maliyeti artar (bkz. [Korumalı ödemeleri tespit etme](Detecting_Shielded_Payments.md)). Aynı gelen görüntüleme anahtarının hem Orchard hem de Ironwood havuzlarında çalışmaya devam etmesinin nedeni budur: [ZIP 326](https://zips.z.cash/zip-0326), alıcıyı Orchard *protokolüyle* sınırlar; bu nedenle Ironwood note şifreli metinleri Orchard biçimindedir ve Ironwood note şifreleme alanı kapsamında hesabın Orchard görüntüleme anahtarlarıyla deneme amaçlı çözülür.

### Tam ve gelen anahtarlar: Türetme neyi belirler?

**Tam** bir görüntüleme anahtarı, dışa dönük görüntüleme yeteneğini türetebilir. Bu sayede denetçi, işlem şifresi çözüldükten sonra bir aktarımın *gönderen* tarafını yeniden oluşturabilir. **Gelen** görüntüleme anahtarı ise bilerek daha sınırlıdır: Gelen note’ları tespit edip şifresini çözer, ancak giden bağlantıları yeniden oluşturamaz. Bu yetenekler arasındaki türetme tek yönlüdür: Gelen anahtar tam anahtardan türetilir, tersi asla olmaz. “Yalnızca gelen” özelliğini salt bir vaat değil, gerçek bir kısıtlama yapan da budur. [ZIP 2005](https://zips.z.cash/zip-2005)’teki `use_qsk` bayrağı türetme biçimini değiştirir; bu nedenle `use_qsk = true` anahtarları eski anahtarın bir çeşidi değil, farklı bir anahtar ailesidir.

## Uygulamaya Yönelik Sonuçlar

- **Borsalar ve ödeme işlemcileri için:** Müşteri yatırımlarını otomatik olarak mutabık hâle getirmek üzere hesabın gelen görüntüleme anahtarını (veya tam kapsam için UFVK’yı) bir tespit düğümüne yükleyin; bunu şeffaf bir adresle yaptığınız gibi yapabilirsiniz, ancak müşterinin harcama anahtarı soğuk depolamadan asla çıkmaz.
- **Denetçiler ve rezerv kanıtı için:** Tam bir görüntüleme anahtarı, “bize güvenin” ifadesini “bunu doğrulayın”a dönüştürür: İzlenen hesapların bakiyeleri ve eksiksiz işlem geçmişi görülür, ancak hesaplara dokunma yetkisi olmaz. Tek bir ödeme hakkında bir defaya mahsus kanıt sunmak için [Ödeme açıklamaları](/zcash-tech/payment-disclosures) ile birlikte kullanın.
- **Durum tespiti için:** Karşı tarafa tüm cüzdanınızın değil, iş ilişkisiyle ilgili hesabın anahtarını verin. İlişki sona erdiğinde hesabı yenileyin.
- **Araç seçimi için:** Zallet UFVK’ları dışa, Sapling genişletilmiş tam görüntüleme anahtarlarını içe aktarır; Zkool ise birleşik ve eski anahtarları yalnızca görüntüleme amaçlı hesaplar olarak kabul eder. Bir cüzdanda standartlaşmadan önce güncel Ironwood hazırlık durumunu gösteren matrisi [Cüzdanlar](/using-zcash/wallets) sayfasından kontrol edin.
- **Bilgi ifşasının bedeli kalıcıdır:** Anahtarı elinde bulunduran her ek kişi, kapatamayacağınız kalıcı bir gizlilik kredi hattı gibidir. Anahtarları her ilişki için ayrı verin, tek bir hesapla sınırlayın ve kimde ne olduğunu kaydedin.

## Sık Yapılan Hatalar

| Yaygın kanı | Gerçekte olan |
| --- | --- |
| “Görüntüleme anahtarı sızarsa fonları harcayabilir.” | Hayır, harcayamaz. Görüntüleme anahtarları harcama yetkisi vermez; sızıntının en kötü sonucu geçmişin açığa çıkmasıdır. |
| “Görüntüleme anahtarını daha sonra iptal edebilirim.” | Hayır, edemezsiniz. Verdiğiniz anahtar, fonlar diğer tarafın anahtarlarına sahip olmadığı bir hesaba taşınana kadar çalışır. |
| “Bir adres için UIVK dışa aktarmak yalnızca o adresi gösterir.” | Görüntüleme anahtarları hesap düzeyinde kapsamlandırılır. UIVK, hesaptaki her havuzun gelen hareketlerini gösterir. |
| “`zcash-cli z_exportviewingkey` hâlâ çalışıyor.” | Hayır. zcashd, 18 Temmuz 2026’da destek sonu nedeniyle durduruldu; bunun yerine Zallet’ın `z_exportviewingkey` / `z_importviewingkey` yöntemlerini kullanın. |
| “Görüntüleme anahtarını bir web aracına yapıştırmak güvenlidir, çünkü salt okunurdur.” | Salt okunur olması, o hesaba ait tüm işlem geçmişinizin siteyi işleten kişiye verildiği gerçeğini değiştirmez. Anahtarı kendi çalıştırdığınız bir cüzdana aktarın. |
| “Zallet, Zallet’ın dışa aktarabildiği her görüntüleme anahtarını içe aktarabilir.” | Hayır. Zallet yalnızca Sapling genişletilmiş tam görüntüleme anahtarlarını içe aktarır. Birleşik `uview…` anahtarları, Zkool gibi birleşik anahtarları kabul eden cüzdanlara aktarılmalıdır. |

## İlgili Sayfalar

- [Ödeme Açıklamaları](/zcash-tech/payment-disclosures) — bir hesaba sürekli erişim izni vermeden tek bir ödemenin seçili ayrıntılarını kanıtlama
- [Birleşik Adresler](/zcash-tech/unified-addresses) — görüntüleme anahtarı alıcılarını taşıyan adres katmanı
- [Ironwood](/zcash-tech/ironwood) — Orchard’in taşındığı NU6.3 korumalı havuzu
- [Turnike](/zcash-tech/the-turnstile) — izleyicilerin takip edebileceği Orchard’den Ironwood’e geçiş mekanizması
- [Korumalı Soğuk İmzalama](/zcash-tech/shielded-cold-signing) — donanım cüzdanlarının görüntüleme anahtarını nasıl paylaştığı ve harcama anahtarını nasıl koruduğu
- [Cüzdanlar](/using-zcash/wallets) — cüzdanların, görüntüleme anahtarı desteğinin ve Ironwood hazırlığının tam dizini
- [Viewing Key](/guides/viewing-key-transaction-export)’den İşlem Geçmişini Dışa Aktarma — içe aktarılan bir anahtarı tam bir txid/ücret/memo geçmiş dosyasına dönüştürme

## Kaynaklar

Görüntüleme anahtarlarını yalnızca gerektiğinde kullanın ve sorulan soruyu yanıtlayan en kısıtlı anahtarı tercih edin.

- [Ödeme açıklamaları](/zcash-tech/payment-disclosures) - bir hesaba sürekli erişim vermeden tek bir ödemenin seçili ayrıntılarını kanıtlama
- [ZIP 326: NU6.3’ün Cüzdanlar Üzerindeki Sonuçları](https://zips.z.cash/zip-0326) — görüntüleme anahtarlarının Orchard ve Ironwood havuzlarında nasıl davrandığı
- [ZIP 318: Orchard’dan Ironwood’e Geçiş](https://zips.z.cash/zip-0318) — bir cüzdanın kendi Orchard fonlarını nasıl taşıdığı ve görüntüleme anahtarının neleri tanıyabildiği
- [ZIP 310](https://zips.z.cash/zip-0310) — görüntüleme anahtarı spesifikasyonu
- [Zallet değişiklik günlüğü](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — hangi sürümün hangi RPC yöntemini eklediği
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — desteklenen hesap ve anahtar türleri
- [ECC, Görüntüleme Anahtarlarını Açıklamak](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Seçici Açıklama ve Görüntüleme Anahtarları](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Video Sunumu](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
