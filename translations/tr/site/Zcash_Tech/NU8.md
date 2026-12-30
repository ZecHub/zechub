<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Basitçe Açıklandı

*Zcash evi için yeni kilitler*

> **19 Aralık 2026 itibarıyla durum:** NU8 17 Aralık 2026 saat 03:33 UTC'de (ABD saat dilimlerinde 16 Aralık akşamı) Ana Ağ'da 3.685.000. blokta etkinleştirildi. [ZIP 280](https://zips.z.cash/zip-0280) bu yüksekliği 13 Aralık 2026'da belirledi; hâlâ Taslak statüsünde. NU8 Test Ağı'nda 4.726.000. blokta etkinleştirildi.

## Özet

- NU8, en son Zcash [ağ yükseltmesidir](/start-here/network-upgrades). Görevi, Zcash'ı kuantum bilgisayarlara hazırlamaktır.
- Şeffaf ZEC yeni bir adres türü kazanıyor. Bu adrese gönderilen coinler yalnızca **Bonsai** ile harcanabilir; bu, karma fonksiyonlarıyla oluşturulmuş bir imzadır.
- **Sapling** havuzu yalnızca çıkışa açık hâle geliyor. Sapling coinlerini harcamaya ve taşımaya devam edebilirsiniz; artık havuza yeni coin giremeyecek.
- İşlemler yeni bir biçim olan **v7**'ye geçiyor. Eski biçimler çalışmaya devam ediyor.
- Bloklar 25 saniyede kalıyor. NU8, 17 Aralık 2026'da Mainnet'te 3.685.000 numaralı blokta etkinleştirildi.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Bu kimler için

- Haberlerde “NU8” veya “kuantuma dayanıklı Zcash” ifadelerini görüp kısa açıklama isteyen yeni başlayanlar
- ZEC varlıklarını şeffaf bir adreste, Sapling adresinde veya donanım cüzdanında tutanlar
- Bağlantı vermek için tek bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## Zcash evi

Zcash'ı üç kapısı olan bir ev olarak düşünün.

- **Cam vitrin**, şeffaf taraftır. Şeffaf `t` adresler Bitcoin gibi çalışır ve herkes içini görebilir. Basın tahminlerine göre burada, açık anahtarları zaten ifşa olmuş yaklaşık 7,45 milyon ZEC bulunuyor ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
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

Sapling coinleriniz NU8 tarafından dondurulmuyor. Ayrı bir öneri, 12 Ocak 2027'den itibaren tüm Sapling harcamalarını duraklatacak. Henüz karar verilmedi. O zamana kadar ne yapmanız gerektiğini öğrenmek için [ZEC'ı Sapling](/using-zcash/moving-out-of-sapling)'dan Çıkarma konusuna bakın.

### Yeni işlem biçimi: v7

İşlem, bölmeleri olan bir kargo kutusu gibidir. v7 biçimi ([ZIP 248](https://zips.z.cash/zip-0248)), üzerinde uzlaşılmış bir bölme listesiyle geliyor ve geliştiriciler kutuyu yeniden tasarlamadan daha sonra yeni bölmeler ekleyebiliyor. v5 ve v6 biçimleri geçerliliğini koruyor; düğümler üçünü de kabul ediyor.

### Daha küçük değişiklikler

- ZIP 280 ayrıca Ağ Sürdürülebilirliği Mekanizması'nın kaldırılma kurallarını ([ZIP 233](https://zips.z.cash/zip-0233)), açık ücretleri ([ZIP 2002](https://zips.z.cash/zip-2002)) ve gelecekteki bir geliştirme ve hukuki savunma fonu için yeni bir kilitli kasa oluşturan, Zcash Community Grants fonlarından 50.000 ZEC'i Ağ Sürdürülebilirliği Mekanizması'na aktaran fonlama değişikliğini ([ZIP 1018](https://zips.z.cash/zip-1018)) listeliyor.
- Geliştiriciler yükseltmeyi konsensüs dal kimliği `0x42E13092` ile tanımlıyor.

<br/>

## NU8 neleri yapmıyor

- Korumalı havuzları tamamen kuantum sonrası hâle getirmiyor. Bu havuz daha sonraki bir adımda geliyor; NU8 bunun için zemin hazırlıyor.
- Blokları 25 saniyede tutuyor; bu hız [NU7](/zcash-tech/nu7) tarafından 6 Kasım 2026'da belirlendi. 20 saniyelik blok fikrinden vazgeçildi.

<br/>

## Yapmanız gerekenler

### ZEC tutuyorsanız

Şimdilik hiçbir şey yapmanız gerekmiyor. Cüzdanınız NU8 desteği olan bir güncelleme yayımladığında:

1. Cüzdanınızı güncelleyin.
2. Şeffaf coinlerinizi yeni kuantum sonrası adresinize taşıyın.
3. Sapling coinlerinizi, cüzdanınızın sunduğu taşıma aracıyla Ironwood'a taşıyın.

Eski şeffaf coinler harcanabilir kalıyor; bu yüzden onlar için acele etmeniz gerekmiyor. Sapling farklı: 12 Ocak 2027 için bir duraklama öneriliyor, bu yüzden o tarihten önce [coinleriSapling taşıyın](/using-zcash/moving-out-of-sapling).

### Cüzdan geliştiriyorsanız

NU8 Mainnet üzerinde etkin olduğundan dal kimliği ve etkinleştirme yüksekliği sabittir. Yeni adreslere alma, bakiyeler, imzalama, Ledger ve Keystone donanım yazılımı, taşıma araçları ve tek kullanımlık anahtarların yeniden kullanılmasına karşı koruma için destek ekleyin.

### Bir düğüm işletiyorsanız

NU8, 3.685.000 numaralı bloktan beri etkindir. NU8 Mainnet desteği olmayan düğüm (node) sürümleri bu blok yüksekliğine ulaşmadan durdu ve ağla bağlantıları kesildi. Bu nedenle, henüz yükseltmediyseniz sürümünüzü yükseltin.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (veya 8.0.0) sürümünü tercih edin. Her ikisi de NU8 ile uyumludur. 3.777.123. bloka (yaklaşık 12 Ocak 2027) kadar desteklenir.
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (veya 1.10.1 / 1.10.0) sürümünü tercih edin. Tümü ana ağda (Mainnet) NU8 desteği sunar. Destek süresi yaklaşık 3.728.739. blokta (Aralık 2026 sonlarında) sona erer.
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) sürümüne yükseltin. v0.6.3 ve önceki sürümler V7 işlemlerini (transactions) ayrıştıramaz ve 3.685.000. blokta eşitlenmeyi durdurur.

### Borsa veya madencilik havuzu işletiyorsanız

Blok (block) ödülleri artık Sapling adresine ödenemez ve yeni coin'lerin Sapling içine korumalı (shielded) olarak aktarılması artık çalışmaz. Ironwood veya şeffaf (transparent) ödeme adreslerini (address) ve yeni adres türünü kullanmayı planlayın.

<br/>

## Coin sahiplerinin anketi

Bağımsız bir coin sahibi anketi 5 Aralık'tan 8 Aralık 2026'da EST saat 08.00'e kadar sürdürdü ([duyurusu](https://x.com/ZakuraZcash/status/2129364079995478024) Zakura tarafından yapıldı). Ankette üç soru soruldu: şeffaf işlemler için karma tabanlı imzalar, bir güvenlik açığı kanıtlanırsa Ironwood'ın geçici olarak durdurulması ve Sapling'e yatırma işlemlerinin kapatılması. Yaklaşık 1,63 milyon ZEC katıldı ve her soruda “evet” yanıtı %99,5'i aştı ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Anket bağlayıcı değildir. ZODL, üç önlemin de amaçlarını destekledi ancak anketin kendisini onaylamadı; ayrıca Sapling yatırmalarının taslak NU8 kapsamına zaten alındığını belirtti ([ZODL'ın Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952) üzerindeki tutumu). Geliştiriciler yükseltmeyi ZIP'ler üzerinden koordine ediyor. Ironwood duraklatması yalnızca acil durumlara yönelik bir anket sorusuydu ve NU8'de böyle bir anahtar yok. Bkz. [Korumalı Coin Sahiplerinin Oylaması](/zcash-tech/shielded-coinholder-voting).

<br/>

## Yaygın yanlış anlamalar

- **“NU8, Zcash'ın tamamını kuantuma dayanıklı hâle getiriyor.”** Şeffaf tarafı kapsıyor ve Sapling'ı kapatmaya başlıyor. Tamamen kuantum sonrası korumalı bir havuz daha sonraki bir adım.
- **“Eski t-adresim kendiliğinden güvenli hâle geliyor.”** Korumayı yalnızca yeni bir kuantum sonrası adrese taşınan coinler alıyor.
- **“NU8, Sapling coinlerimi dondurdu.”** NU8 sonrasında da harcama ve taşıma işlemleri devam ediyor. 12 Ocak 2027'de başlayacak bir duraklama ayrıca öneriliyor ve henüz karara bağlanmadı.
- **“Anket NU8'i karara bağladı.”** Anket bağlayıcı değildi. Yükseltmeyi ZIP'ler ve geliştiriciler belirliyor.
- **“Bonsai, ZIP 248'dir.”** Bonsai, ZIP 274'tür. ZIP 248 işlem biçimidir.
- **“Bloklar yeniden hızlanıyor.”** Bloklar 25 saniyede kalıyor.

<br/>

## Sözlük

| Terim | Sade açıklama |
|---|---|
| NU8 | ZIP 280'de tanımlanan, en son Zcash ağ yükseltmesi (network upgrade); Mainnet'te 3.685.000 numaralı blokta etkinleştirildi |
| Post-quantum | Büyük bir kuantum bilgisayarın saldırılarına direnmek üzere tasarlanmış |
| Bonsai | Şeffaf coin'ler için özet fonksiyonlarından oluşturulmuş bir imza (signature) şeması (ZIP 274) |
| Transparent address | `t` ile başlayan ve Bitcoin adresi gibi çalışan herkese açık bir adres |
| Sapling | Eski korumalı (shielded) havuz (pool); yalnızca çıkışa açık hâle geliyor |
| Ironwood | Daha yeni korumalı havuz; gizli ZEC için kullanılır |
| v7 transaction | ZIP 248'deki yeni işlem (transaction) biçimi |
| Consensus branch ID | Bir ağ kuralları kümesini tanımlayan numara |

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
