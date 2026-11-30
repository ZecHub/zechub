# Zero to Zero Knowledge: Şeffaf (Transparent) ve Korumalı (Shielded) İşlemler (Transactions) ile Birleşik Adresler (Unified Addresses)

**Seri:** Zero to Zero Knowledge

Zcash hakkında ilk kez bilgi ediniyorsanız, kullanılabilecek iki tür işlem olduğunu göreceksiniz: **Şeffaf** ve **Korumalı**.  

Bugün bunları öğrenecek ve #Zcash ekosistemindeki yeni özelliklerden biri olan **Birleşik Adresler**i ele alacağız.

---

## Şeffaf ve Korumalı İşlemler

- **Şeffaf İşlemler**, **t-adresleri** (Base58 kodlu) kullanır. Bitcoin’de olduğu gibi her şey herkese açıktır.  
- **Korumalı İşlemler**, **Sapling** veya **Orchard** havuzları için kodlanmış adresleri kullanır. Bunlar, sıfır bilgi kanıtları kullanarak göndericiyi, alıcıyı ve tutarı gizler.

**Korumalı İşlem**, Sapling/Orchard havuzları için kodlanmış adreslere sahip herhangi bir işlemi ifade eder.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Birleşik Adresler (UA’ler)**, korumalı veya şeffaf işlemleri tek bir adres altında **birleştirmek** için tasarlanmıştır.

---

## Zcash İçindeki Adres Türleri

Kullanımda olan 3 tür adres vardır:

1. **(T) Şeffaf** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Birleşik Adres** – Bech32m  

Karakter sayısı (ve dolayısıyla QR kodunun boyutu) her türde artar.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Birleşik Adresler Nasıl Çalışır?

Adresler ve anahtarlar, bir bayt dizisi olarak kodlanır (**Ham Kodlama (Raw Encoding)**).  
Bir **Alıcı Kodlaması (Receiver Encoding)**, belirli bir protokol kullanılarak bir varlığın aktarılması için gereken tüm bilgileri içerir.

Bir Birleşik Adresin ham kodlaması, alıcıların kodlamalarının (tür kodu, uzunluk, adres) birleşimidir:

- UA: `0x03`  
- Sapling: `0x02`  
- Şeffaf: `0x01`  

**Önemli**: Her UA’de **en az bir korumalı ödeme adresi** bulunmalıdır. (Sprout adresleri, Canopy yükseltmesinden sonra artık desteklenmemektedir.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Tam özellik: **[ZIP-316: Birleşik Adresler](https://zips.z.cash/zip-0316)**

---

## Birleşik Adreslerin Avantajları

- **Borsalar için daha kolay** - Artık korumalı yatırma/çekme işlemlerini daha güvenli biçimde destekleyebilirler.  
- **Geleceğe hazır** - Yeni korumalı havuzlar, cüzdanları bozmadan eklenebilir.  
- **Varsayılan Olarak Korumalı (Shielded-by-Default)** - Her UA en az bir korumalı adres içerdiğinden, gizlilik her zaman kullanılabilir.

Bu, daha fazla ZEC değerinin korumalı havuza taşınmasına şimdiden yardımcı olan temel bir değişimdir.

---

## Orchard İşlemleri ve Eylemler

Orchard, **Eylemler (Actions)** adlı yeni bir kavram sundu:

- Bir işlemdeki tüm Eylemler için **tek bir bağlantı noktası** kullanarak meta veri sızıntısını azaltırlar.  
- (V4) Harcama + Çıktı alanlarını tek bir değer kriptografik taahhüdünde birleştirirler.  
- Bu, Halo2 kanıt sisteminin performans optimizasyonlarını mümkün kılar.

Daira, bağlantı noktası konumlarını açıklıyor (zcon3):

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

## Değer Bakiyesi ve Gizlilik

Bazı durumlarda (ör. havuzlar arası işlemler) tutarlar dışarıdaki bir gözlemci tarafından görülebilir. Ancak `valueBalanceSapling` ve `valueBalanceOrchard`, korumalı havuzlardaki toplam ZEC değerini kanıtlamak ve sahteciliği önlemek için **homomorfik kriptografik taahhütler** kullanır.

Daha fazlasını okuyun: [ZIP 209: Aralık Dışı Zincir Değer Havuzu Bakiyelerini Yasaklama](https://zips.z.cash/zip-0209)

---

## Bir İşlemin Neleri Açığa Çıkardığını Önceden Görmek

Bu başlık yazıldığında, dönemin ECC ekibi (şimdi ZODL, Zcash Açık Geliştirme Laboratuvarı; Zashi cüzdanı ise artık Zodl) kullanıcıların önerilen bir işlemi önizlemesine ve gizlilik özelliklerine göre kabul veya reddetmesine olanak tanıyacak yeni `zcashd` RPC yöntemleri planlıyordu. Uygulamada `zcashd`, [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html) üzerinde, politikanın izin verdiğinden daha fazlasını açığa çıkaracak tüm gönderimleri reddeden bir `privacyPolicy` bağımsız değişkeni kazandı (varsayılan değer `FullPrivacy`’dir). `zcashd` ise 18 Temmuz 2026’da [kullanım ömrünün sonuna](https://zcash.github.io/zcash/user/end-of-life.html) ulaştı ve artık çalışmıyor.

Yerine geçen cüzdan olan [Zallet](https://github.com/zcash/zallet) (beta sürümünde), aynı politika değerlerini korur. [RPC başvurusu](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) ayrıca bir işlem oluşturan ve gerektirdiği asgari gizlilik politikasını bildiren `pczt_create` ile yalnızca çağıran taraf bu politikayı kabul ettikten sonra imzalayan `pczt_sign` öğelerini de açıklar. Birlikte, başlığın tarif ettiği önizle-ve-sonra-kabul-et akışını sağlarlar.

---

## Öneri

Bu başlık başlangıçta, göndermeden önce gösterdiği işlem planı nedeniyle **YWallet** cüzdanını işaret ediyordu. YWallet artık bakımı yapılmıyor ve Ironwood için güncellenmeyecek; bu nedenle Zinciri artık takip edemiyor. Bunun yerine [Cüzdanlar](https://zechub.wiki/wallets) sayfasından bakımı sürdürülen bir cüzdan seçin ve işlem gönderilmeden önce neleri açığa çıkaracağını bildiren bir cüzdanı tercih edin.

İşlem gizliliği hakkında harika makale: https://medium.com/@hanh.huynh/

---

**ZecHub (@ZecHub) tarafından yazılan özgün başlık**  
https://x.com/ZecHub/status/1628498645627666432

---

*Bu sayfa, ZecHub wiki’si için özgün Zero to Zero Knowledge başlığından derlenmiştir.*
