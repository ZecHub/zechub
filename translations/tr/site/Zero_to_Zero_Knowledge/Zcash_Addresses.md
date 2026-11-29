# Zero to Zero Knowledge: Transparent vs Shielded İşlemler ve Unified Address

**Seri:** Zero to Zero Knowledge

Zcash hakkında ilk kez bilgi ediniyorsanız, kullanılabilen iki tür işlem olduğunu göreceksiniz: **Transparent** ve **Shielded**.  

Bugün bunları öğrenecek ve #Zcash ekosistemindeki yeni özelliklerden biri olan **Unified Address** konusunu ele alacağız.

---

## Transparent vs Shielded İşlemler

- **Transparent İşlemler** **t-addresses** kullanır (Base58 kodlu). Her şey herkese açık şekilde görünür - tıpkı Bitcoin gibi.  
- **Shielded İşlemler** **Sapling** veya **Orchard** havuzları için kodlanmış adresleri kullanır. Bunlar, sıfır bilgi ispatları kullanarak göndereni, alıcıyı ve miktarı gizler.

**Shielded Transaction**, Sapling/Orchard havuzları için kodlanmış adresler içeren her türlü işlemi ifade eder.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Unified Addresses (UA'lar)**, shielded veya transparent işlemleri tek bir adres altında **birleştirmek** için tasarlanmıştır.

---

## Zcash'teki Adres Türleri

Kullanımda olan 3 adres türü vardır:

1. **(T) Transparent** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Unified Address** – Bech32m  

Karakter sayısı (ve dolayısıyla QR kod boyutu) her türde artar.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Unified Address Nasıl Çalışır

Adresler ve anahtarlar bir bayt dizisi olarak kodlanır (**Raw Encoding**).  
Bir **Receiver Encoding**, belirli bir protokol kullanarak bir varlığı transfer etmek için gerekli tüm bilgileri içerir.

Bir Unified Address'in raw encoding'i, alıcıların encoding'lerinin (typecode, length, addr) birleşimidir:

- UA: `0x03`  
- Sapling: `0x02`  
- Transparent: `0x01`  

**Önemli**: Her UA içinde **en az bir shielded ödeme adresi** bulunmalıdır. (Sprout adresleri, Canopy yükseltmesinden sonra artık desteklenmiyor.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Tam spesifikasyon: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

---

## Unified Address'in Faydaları

- **Borsalar için daha kolay** - Artık shielded yatırma/çekme işlemlerini daha güvenli şekilde destekleyebilirler.  
- **Geleceğe dayanıklı** - Yeni shielded havuzlar, cüzdanları bozmadan eklenebilir.  
- **Varsayılan olarak Shielded** - Her UA en az bir shielded adres içerir, bu nedenle gizlilik her zaman kullanılabilir.

Bu, daha fazla ZEC'in shielded havuza taşınmasına şimdiden yardımcı olan temel bir değişimdir.

---

## Orchard İşlemleri ve Actions

Orchard, **Actions** adı verilen yeni bir kavramı tanıttı:

- Bir işlemdeki tüm Actions için **tek bir anchor** kullanarak metadata sızıntısını azaltırlar.  
- (V4) Spend + Output alanlarını tek bir değer taahhüdünde birleştirirler.  
- Bu, Halo2 ispat sisteminde performans optimizasyonlarını mümkün kılar.

Daira, Anchor konumlarını açıklıyor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Value Balance ve Gizlilik

Bazı durumlarda (ör. havuzlar arası işlemler) miktarlar dışarıdan bir gözlemci tarafından görülebilir. Ancak `valueBalanceSapling` ve `valueBalanceOrchard`, shielded havuzlardaki toplam ZEC'i kanıtlamak ve sahteciliği önlemek için **homomorphic commitments** kullanır.

Daha fazlasını okuyun: [ZIP 209: Menzil Dışı Zincir Değer Havuzu Bakiyelerini Yasaklama](https://zips.z.cash/zip-0209)

---

## Bir İşlemin Neleri Ortaya Çıkardığını Önizleme

Bu başlık yazıldığında, o zamanki ECC ekibi (şimdi ZODL olan, Zashi cüzdanı artık Zodl olan Zcash Open Development Lab) kullanıcıların önerilen bir işlemi önizlemesine ve gizlilik özelliklerine göre kabul veya reddetmesine olanak tanıyacak yeni `zcashd` RPC yöntemleri planlıyordu. Uygulamada `zcashd`, [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html) üzerinde politikanın izin verdiğinden fazlasını açığa çıkaracak tüm gönderimleri reddeden bir `privacyPolicy` bağımsız değişkeni kazandı (varsayılan değer `FullPrivacy`). `zcashd` ise 18 Temmuz 2026'da [kullanım ömrünün sonuna](https://zcash.github.io/zcash/user/end-of-life.html) ulaştı ve artık çalışmıyor.

Yerine geçen cüzdanı (wallet), [Zallet](https://github.com/zcash/zallet) (beta sürümünde), aynı politika değerlerini korur. [RPC başvurusu](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) ayrıca, işlem (transaction) oluşturan ve ihtiyaç duyduğu asgari gizlilik (privacy) politikasını bildiren `pczt_create` ile yalnızca çağıranın bu politikayı kabul ettiğini onaylamasının ardından imzalayan `pczt_sign` öğelerini de açıklar. Bunlar birlikte, ileti dizisinin tarif ettiği önce önizleme, ardından kabul etme akışını sağlar.

---

## Tavsiye

Bu ileti dizisi, başlangıçta gönder tuşuna basmadan önce gösterdiği işlem planı nedeniyle **YWallet**'a yönlendiriyordu. YWallet artık bakımı yapılmıyor ve Ironwood için güncellenmeyecek; dolayısıyla artık zinciri takip edemiyor. Bunun yerine [Cüzdanlar](https://zechub.wiki/wallets) sayfasından bakımı yapılan bir cüzdan seçin ve işleminiz gönderilmeden önce neleri açığa çıkaracağını size bildiren bir cüzdanı tercih edin.

İşlem gizliliği üzerine harika makale: https://medium.com/@hanh.huynh/

---

**ZecHub (@ZecHub) tarafından hazırlanan orijinal flood**  
https://x.com/ZecHub/status/1628498645627666432

---

*Bu sayfa, ZecHub wiki için orijinal Zero to Zero Knowledge flood'undan derlenmiştir.*
