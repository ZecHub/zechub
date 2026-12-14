<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Basitçe Açıklandı

*Zcash evi için yeni kilitler*

> **11 Aralık 2026 itibarıyla durum:** NU8 hâlâ taslak. [ZIP 280](https://zips.z.cash/zip-0280) Taslak statüsünde. Testnet etkinleştirme yüksekliğini 4.726.000. blok olarak belirliyor ve Mainnet etkinleştirme yüksekliğini açık bırakıyor. Yükseltme devreye alınmadan önce ayrıntılar değişebilir.

## Özet

- NU8, sıradaki Zcash [ağ yükseltmesi](/start-here/network-upgrades). Görevi, Zcash'ı kuantum bilgisayarlara hazırlamak.
- Şeffaf ZEC yeni bir adres türü kazanıyor. Bu adrese gönderilen coinler yalnızca **Bonsai** ile harcanabilir; bu, karma fonksiyonlarıyla oluşturulmuş bir imzadır.
- **Sapling** havuzu yalnızca çıkışa açık hâle geliyor. Sapling coinlerini harcamaya ve taşımaya devam edebilirsiniz; artık havuza yeni coin giremeyecek.
- İşlemler yeni bir biçim olan **v7**'ye geçiyor. Eski biçimler çalışmaya devam ediyor.
- Bloklar 25 saniyede kalıyor. Mainnet etkinleştirme tarihi henüz belirlenmedi.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Bu kimler için

- Haberlerde “NU8” veya “kuantuma dayanıklı Zcash” ifadelerini görüp kısa açıklama isteyen yeni başlayanlar
- ZEC varlıklarını şeffaf bir adreste, Sapling adresinde veya donanım cüzdanında tutanlar
- Bağlantı vermek için tek bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## Zcash evi

Zcash'ı üç kapısı olan bir ev olarak düşünün.

- **Cam vitrin**, şeffaf taraftır. Şeffaf (`t`) adresler Bitcoin gibi çalışır ve herkes içini görebilir. Basın tahminlerine göre burada, açık anahtarları zaten ifşa olmuş yaklaşık 7,45 milyon ZEC bulunuyor ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Yan kapı**, eski korumalı havuz olan [Sapling](/zcash-tech/sapling)'dır.
- **Kasa**, yeni korumalı havuz olan [Ironwood](/zcash-tech/ironwood)'dır. Bu havuzdaki note'lar, gelecekteki kuantum sonrası bir protokole taşınabilir.

Büyük bir kuantum bilgisayar bir gün eski kilitleri açabilir, çünkü bu kilitler eliptik eğri matematiğine dayanıyor. Bugün böyle bir makine yok. Zcash geliştiricileri, kimse kapıyı zorlamaya çalışmıyorken kilitleri erkenden değiştirmeyi tercih ediyor.

<br/>

## NU8 neleri değiştiriyor

### Vitrin için yeni bir kilit

Bugün şeffaf bir coin, ECDSA imzasıyla harcanıyor. Bir kuantum bilgisayar bu imzayı taklit edebilir. NU8, coinlerin **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)) ile harcandığı yeni bir adres türü ekliyor. Bonsai yalnızca karma fonksiyonlarıyla oluşturuluyor ve araştırmacılar iyi bir karma fonksiyonuna yönelik hızlı bir kuantum saldırısı bilmiyor. Donanım cüzdanı bu imzayı saniyeler içinde oluşturuyor. Bu özelliği Zcash'a ekleme kuralları [ZIP 273](https://zips.z.cash/zip-0273) içinde yer alıyor.

Eski şeffaf coinler çalışmaya ve bugünkü gibi harcanmaya devam ediyor. Yeni korumayı yalnızca yeni adres türüne gönderilen coinler alıyor; bu nedenle cüzdanlar destek sunduğunda coinlerinizi taşımanız gerekecek.

Bonsai tasarımı hâlâ inceleniyor ve henüz bağımsız bir güvenlik denetiminden geçmedi.

### Sapling yalnızca çıkışa açık hâle geliyor

NU8 sonrasında Sapling havuzuna yeni hiçbir şey giremeyecek ([ZIP 219](https://zips.z.cash/zip-0219)). Sapling coinlerini harcamaya, bunları Sapling adresleri arasında göndermeye ve Ironwood'e ya da başka bir yere taşımaya devam edebilirsiniz. Madenciler artık Sapling içinde blok ödülü alamayacak.

Bunun nedeni, kuantum kırılması sonrasında Sapling note'larının kurtarılamayacak olmasıdır. Girişi kapatmak, havuzun büyümesini durdurur ve geliştiricilerin Ironwood'e odaklanmasını sağlar. Zcash bunu daha önce yaptı. Sprout, Canopy'te yeni coinlere kapatıldı; Orchard ise NU6'te kapatıldı.3.

Sapling coinleriniz dondurulmuyor.

### Yeni işlem biçimi: v7

İşlem, bölmeleri olan bir kargo kutusu gibidir. v7 biçimi ([ZIP 248](https://zips.z.cash/zip-0248)), üzerinde uzlaşılmış bir bölme listesiyle geliyor ve geliştiriciler kutuyu yeniden tasarlamadan daha sonra yeni bölmeler ekleyebiliyor. v5 ve v6 biçimleri geçerliliğini koruyor; düğümler üçünü de kabul ediyor.

### Daha küçük değişiklikler

- ZIP 280 ayrıca Ağ Sürdürülebilirliği Mekanizması'nın kaldırılma kurallarını ([ZIP 233](https://zips.z.cash/zip-0233)), açık ücretleri ([ZIP 2002](https://zips.z.cash/zip-2002)) ve gelecekteki bir geliştirme ve hukuki savunma fonu için yeni bir kilitli kasa oluşturan, Zcash Community Grants fonlarından 50.000 ZEC'i Ağ Sürdürülebilirliği Mekanizması'na aktaran fonlama değişikliğini ([ZIP 1018](https://zips.z.cash/zip-1018)) listeliyor.
- Geliştiriciler yükseltmeyi konsensüs dal kimliği `0x42E13092` ile tanımlıyor.

<br/>

## NU8 neleri yapmıyor

- Korumalı havuzları tamamen kuantum sonrası hâle getirmiyor. Bu havuz daha sonraki bir adımda geliyor; NU8 bunun için zemin hazırlıyor.
- Blokları 25 saniyede tutuyor; bu hız [NU7](/zcash-tech/nu7) tarafından 6 Kasım 2026'da belirlendi. 20 saniyelik blok fikrinden vazgeçildi.
- Mainnet tarihi belirlemiyor. Etkinleştirme yüksekliği, özellikler kesinleşince ZIP 280 içinde belirlenecek.

<br/>

## Yapmanız gerekenler

### ZEC tutuyorsanız

Şimdilik hiçbir şey yapmanız gerekmiyor. NU8 desteği olan cüzdan güncellemesi yayımlandığında ve etkinleştirme yüksekliği belirlendiğinde:

1. Cüzdanınızı güncelleyin.
2. Şeffaf coinlerinizi yeni kuantum sonrası adresinize taşıyın.
3. Sapling coinlerinizi, cüzdanınızın sunduğu taşıma aracıyla Ironwood'a taşıyın.

Eski coinler harcanabilir kalıyor; bu yüzden acele etmeniz gerekmiyor.

### Cüzdan geliştiriyorsanız

Birinci aşama: NU8 dal kimliğini ekleyin ve etkinleştirme yüksekliğini birkaç bağımsız kaynaktan, örneğin üç kaynaktan ikisinden doğrulayın. İkinci aşama, son özellikler yayımlandıktan sonra: yeni adreslere alma, bakiyeler, imzalama, Ledger ve Keystone donanım yazılımı, taşıma araçları ve tek kullanımlık anahtarların yeniden kullanılmasına karşı koruma.

### Borsa veya madencilik havuzu işletiyorsanız

Blok ödülleri artık Sapling'e ödenemeyecek ve yeni coinlerin Sapling içine aktarılması duracak. Özellikler kesinleştikten sonra Ironwood veya şeffaf ödeme adresleri ile yeni adres türü için plan yapın.

<br/>

## Coin sahiplerinin anketi

Bağımsız bir coin sahibi anketi 5 Aralık'tan 8 Aralık 2026'da EST saat 08.00'e kadar sürdürdü ([duyurusu](https://x.com/ZakuraZcash/status/2129364079995478024) Zakura tarafından yapıldı). Ankette üç soru soruldu: şeffaf işlemler için karma tabanlı imzalar, bir güvenlik açığı kanıtlanırsa Ironwood'ın geçici olarak durdurulması ve Sapling'e yatırma işlemlerinin kapatılması. Yaklaşık 1,63 milyon ZEC katıldı ve her soruda “evet” yanıtı %99,5'i aştı ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Anket bağlayıcı değildir. ZODL, üç önlemin de amaçlarını destekledi ancak anketin kendisini onaylamadı; ayrıca Sapling yatırmalarının taslak NU8 kapsamına zaten alındığını belirtti ([ZODL'ın Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952) üzerindeki tutumu). Geliştiriciler yükseltmeyi ZIP'ler üzerinden koordine ediyor. Ironwood duraklatması yalnızca acil durumlara yönelik bir anket sorusuydu ve NU8'de böyle bir anahtar yok. Bkz. [Korumalı Coin Sahiplerinin Oylaması](/zcash-tech/shielded-coinholder-voting).

<br/>

## Yaygın yanlış anlamalar

- **“NU8, Zcash'ın tamamını kuantuma dayanıklı hâle getiriyor.”** Şeffaf tarafı kapsıyor ve Sapling'ı kapatmaya başlıyor. Tamamen kuantum sonrası korumalı bir havuz daha sonraki bir adım.
- **“Eski t-adresim kendiliğinden güvenli hâle geliyor.”** Korumayı yalnızca yeni bir kuantum sonrası adrese taşınan coinler alıyor.
- **“Sapling coinlerim dondurulacak.”** NU8 sonrasında da harcama ve taşıma işlemleri devam ediyor.
- **“Anket NU8'i karara bağladı.”** Anket bağlayıcı değildi. Yükseltmeyi ZIP'ler ve geliştiriciler belirliyor.
- **“Bonsai, ZIP 248'dir.”** Bonsai, ZIP 274'tür. ZIP 248 işlem biçimidir.
- **“Bloklar yeniden hızlanıyor.”** Bloklar 25 saniyede kalıyor.

<br/>

## Sözlük

| Terim | Basit açıklama |
|---|---|
| NU8 | Sıradaki Zcash ağ yükseltmesi; ZIP 280 içinde tanımlanmıştır |
| Post-quantum | Büyük bir kuantum bilgisayarın saldırılarına dayanacak şekilde tasarlanmış |
| Bonsai | Şeffaf coinler için, karma fonksiyonlarıyla oluşturulmuş imza şeması (ZIP 274) |
| Transparent address | `t` ile başlayan, Bitcoin adresi gibi çalışan herkese açık adres |
| Sapling | Yalnızca çıkışa açık hâle gelen eski korumalı havuz |
| Ironwood | Özel ZEC'ların bulunduğu yeni korumalı havuz |
| v7 transaction | ZIP 248'de tanımlanan yeni işlem biçimi |
| Consensus branch ID | Bir ağ kuralı kümesini tanımlayan numara |

<br/>

## Kaynaklar

- [ZIP 280: NU8 Ağ Yükseltmesinin Devreye Alınması](https://zips.z.cash/zip-0280)
- [ZIP 273: Kuantum Sonrası Şeffaf Protokol](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Kuantum Sonrası Şeffaf İmza Şeması](https://zips.z.cash/zip-0274)
- [ZIP 219: Sapling Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0219)
- [ZIP 248: Genişletilebilir İşlem Biçimi](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Bağımsız Coin Sahipleri Anketi Hakkında ZODL'ın Tutumu](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: X'teki coin sahibi anketi duyurusu (5 Aralık 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash sahipleri, ezici çoğunlukla kuantum sonrası yükseltmeleri destekliyor (8 Aralık 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash sahipleri üç kuantum güvenliği önlemini destekliyor](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash geliştiricileri Bonsai'ı tanıtıyor (Aralık 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## İlgili sayfalar

- [NU7](/zcash-tech/nu7)
- [Bonsai, Basitçe Açıklandı](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum)
- [Kuantum Sonrası Güvenlik](/zcash-tech/post-quantum-security)
- [Korumalı Coin Sahiplerinin Oylaması](/zcash-tech/shielded-coinholder-voting)
- [Zcash Ağ Yükseltmeleri](/start-here/network-upgrades)

_Yazan: [Olly Okeev](https://x.com/OllyOkeev), ZecHub için._
