<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, Basitçe Açıklanıyor

*Zcash evine yeni kilitler*

<<<<<<< HEAD
> **19 Aralık 2026 itibarıyla durum:** NU8, 17 Aralık 2026'da 03:33 UTC'de (ABD saat dilimlerinde 16 Aralık akşamı) 3.685.000 numaralı blokta Mainnet'te etkinleştirildi. [ZIP 280](https://zips.z.cash/zip-0280) bu yüksekliği 13 Aralık 2026'da belirledi; hâlâ Taslak durumunda. NU8, Testnet'te 4.726.000 numaralı blokta etkinleştirildi.
=======
> **19 Aralık 2026 itibarıyla durum:** NU8 17 Aralık 2026 saat 03:33 UTC'de (ABD saat dilimlerinde 16 Aralık akşamı) Ana Ağ'da 3.685.000. blokta etkinleştirildi. [ZIP 280](https://zips.z.cash/zip-0280) bu yüksekliği 13 Aralık 2026'da belirledi; hâlâ Taslak statüsünde. NU8 Test Ağı'nda 4.726.000. blokta etkinleştirildi.
>>>>>>> i18n/sync-4defef01-win6-shard1

## Kısaca

<<<<<<< HEAD
- NU8, en yeni Zcash [ağ yükseltmesidir](/start-here/network-upgrades). Görevi, Zcash'ı kuantum bilgisayarlara hazırlamaktır.
- Şeffaf ZEC yeni bir adres türü kazanıyor. Buraya gönderilen coinler yalnızca hash fonksiyonlarıyla oluşturulmuş bir imza olan **Bonsai** ile harcanabilir.
- **Sapling** havuzu yalnızca çıkışa açık hâle geliyor. Sapling coinleri harcamaya ve taşımaya devam edebilirsiniz; artık yeni coinler bu havuza giremeyecek.
- İşlemler yeni bir biçime, **v7**'ye geçiyor. Eski biçimler çalışmaya devam edecek.
- Blok süresi 25 saniye olarak kalıyor. NU8, 17 Aralık 2026'da 3.685.000 numaralı blokta Mainnet'te etkinleştirildi.
=======
- NU8, en son Zcash [ağ yükseltmesidir](/start-here/network-upgrades). Görevi, Zcash'ı kuantum bilgisayarlara hazırlamaktır.
- Şeffaf ZEC yeni bir adres türü kazanıyor. Bu adrese gönderilen coinler yalnızca **Bonsai** ile harcanabilir; bu, karma fonksiyonlarıyla oluşturulmuş bir imzadır.
- **Sapling** havuzu yalnızca çıkışa açık hâle geliyor. Sapling coinlerini harcamaya ve taşımaya devam edebilirsiniz; artık havuza yeni coin giremeyecek.
- İşlemler yeni bir biçim olan **v7**'ye geçiyor. Eski biçimler çalışmaya devam ediyor.
- Bloklar 25 saniyede kalıyor. NU8, 17 Aralık 2026'da Mainnet'te 3.685.000 numaralı blokta etkinleştirildi.
>>>>>>> i18n/sync-4defef01-win6-shard1

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Bu kimler için

- Haberlerde “”NU8”” veya “”kuantuma dayanıklı Zcash”” ifadelerini görüp kısa açıklamayı isteyen yeni başlayanlar
- ZEC varlıklarını şeffaf bir adreste, Sapling adresinde veya donanım cüzdanında tutan herkes
- Bağlantı vermek için tek bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## Zcash evi

Zcash'ı üç kapısı olan bir ev olarak düşünün.

<<<<<<< HEAD
- **Camlı dükkân** şeffaf taraftır. Şeffaf `t` adresleri Bitcoin gibi çalışır ve herkes içini görebilir. Basın tahminlerine göre, açık anahtarları zaten açığa çıkmış yaklaşık 7,45 milyon ZEC burada bulunuyor ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Yan kapı**, eski korumalı havuz olan [Sapling](/zcash-tech/sapling)'dir.
- **Kasa**, yeni korumalı havuz olan [Ironwood](/zcash-tech/ironwood)'dir. Bu havuzdaki note'lar gelecekteki kuantum sonrası bir protokole taşınabilir.
=======
- **Cam vitrin**, şeffaf taraftır. Şeffaf `t` adresler Bitcoin gibi çalışır ve herkes içini görebilir. Basın tahminlerine göre burada, açık anahtarları zaten ifşa olmuş yaklaşık 7,45 milyon ZEC bulunuyor ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Yan kapı**, eski korumalı havuz olan [Sapling](/zcash-tech/sapling)'dır.
- **Kasa**, yeni korumalı havuz olan [Ironwood](/zcash-tech/ironwood)'dır. Bu havuzdaki note'lar, gelecekteki kuantum sonrası bir protokole taşınabilir.
>>>>>>> i18n/sync-4defef01-win6-shard1

Büyük bir kuantum bilgisayar, eliptik eğri matematiğine dayandıkları için bir gün eski kilitleri açabilir. Bugün böyle bir makine yok. Zcash geliştiricileri, kimse kapı kolunu denemiyorken kilitleri erkenden değiştirmeyi tercih ediyor.

<br/>

## NU8 neleri değiştiriyor

### Dükkân için yeni bir kilit

Bugün şeffaf bir coin, ECDSA imzasıyla harcanıyor. Bir kuantum bilgisayar bu imzayı taklit edebilir. NU8, coinleri **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)) ile harcanan yeni bir adres türü ekliyor. Bonsai yalnızca hash fonksiyonlarından oluşur ve araştırmacılar iyi bir hash'e karşı hızlı bir kuantum saldırısı bilmiyor. Bir donanım cüzdanı bu imzayı saniyeler içinde oluşturur. Bunun Zcash'e eklenmesine ilişkin kurallar [ZIP 273](https://zips.z.cash/zip-0273)'te yer alıyor.

Eski şeffaf coinler çalışmaya devam eder ve bugün olduğu gibi harcanır. Yeni korumadan yalnızca yeni adres türüne gönderilen coinler yararlanır; bu nedenle cüzdanlar desteklediğinde kullanıcıların coinlerini bir kez taşıması gerekecek.

Bonsai tasarımı hâlâ inceleniyor ve henüz bağımsız bir güvenlik denetiminden geçmedi.

### Sapling yalnızca çıkışa açık hâle geliyor

NU8 sonrasında Sapling havuzuna yeni hiçbir şey giremeyecek ([ZIP 219](https://zips.z.cash/zip-0219)). Sapling coinlerini harcamaya, bunları Sapling adresleri arasında göndermeye ve Ironwood'e ya da başka yerlere taşımaya devam edebilirsiniz. Madenciler artık Sapling içinde blok ödülü alamayacak.

Bunun nedeni, kuantum güvenliğinin kırılması durumunda Sapling note'larının kurtarılamayacak olmasıdır. Girişi kapatmak, havuzun büyümesini durdurur ve geliştiricilerin Ironwood'e odaklanmasını sağlar. Zcash bunu daha önce yaptı. Sprout'e yeni coin girişleri Canopy'te, Orchard'e ise NU6'te kapatıldı.3.

Sapling coinleriniz dondurulmuyor.

### Yeni işlem biçimi: v7

İşlem, bölmeleri olan bir kargo kutusu gibidir. v7 biçimi ([ZIP 248](https://zips.z.cash/zip-0248)), üzerinde uzlaşılmış bir bölme listesiyle gelir; geliştiriciler kutuyu yeniden tasarlamadan daha sonra yeni bölmeler ekleyebilir. v5 ve v6 biçimleri geçerliliğini korur ve düğümler üçünü de kabul eder.

### Daha küçük değişiklikler

- ZIP 280 ayrıca Ağ Sürdürülebilirlik Mekanizmasının kaldırılma kurallarını ([ZIP 233](https://zips.z.cash/zip-0233)), açıkça belirtilen ücretleri ([ZIP 2002](https://zips.z.cash/zip-2002)) ve gelecekteki bir geliştirme ve yasal savunma fonu için yeni bir kilitli kasa oluşturan, Zcash Community Grants fonlarından 50.000 ZEC'i Ağ Sürdürülebilirlik Mekanizmasına aktaran bir finansman değişikliğini ([ZIP 1018](https://zips.z.cash/zip-1018)) listeliyor.
- Geliştiriciler yükseltmeyi, konsensüs dalı kimliği `0x42E13092` ile tanımlar.

<br/>

## NU8 ne yapmıyor

<<<<<<< HEAD
- Korumalı havuzları tamamen kuantum sonrası hâle getirmiyor. Bu havuz daha sonraki bir adımda gelecek ve NU8 bunun için zemin hazırlıyor.
- Blok süresini 25 saniyede tutuyor; bu süre [NU7](/zcash-tech/nu7) tarafından 6 Kasım 2026'da belirlendi. 20 saniyelik blok fikrinden vazgeçildi.
=======
- Korumalı havuzları tamamen kuantum sonrası hâle getirmiyor. Bu havuz daha sonraki bir adımda geliyor; NU8 bunun için zemin hazırlıyor.
- Blokları 25 saniyede tutuyor; bu hız [NU7](/zcash-tech/nu7) tarafından 6 Kasım 2026'da belirlendi. 20 saniyelik blok fikrinden vazgeçildi.
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## Yapmanız gerekenler

### ZEC tutuyorsanız

<<<<<<< HEAD
Şimdilik hiçbir şey. Cüzdanınız NU8 desteği içeren bir güncelleme yayımladığında:
=======
Şimdilik hiçbir şey yapmanız gerekmiyor. Cüzdanınız NU8 desteği olan bir güncelleme yayımladığında:
>>>>>>> i18n/sync-4defef01-win6-shard1

1. Cüzdanınızı güncelleyin.
2. Şeffaf coinleri yeni kuantum sonrası adresinize taşıyın.
3. Sapling coinlerini, cüzdanınızın sunduğu taşıma aracıyla Ironwood'e taşıyın.

Eski coinler harcanabilir durumda kalır; bu nedenle acele etmeniz gerekmez.

### Cüzdan geliştiriyorsanız

<<<<<<< HEAD
NU8 Mainnet'te etkin olduğundan dal kimliği ve etkinleştirme yüksekliği sabittir. Yeni adreslere para alma, bakiyeler, imzalama, Ledger ve Keystone donanım yazılımı, taşıma araçları ve tek kullanımlık anahtarların yeniden kullanımına karşı koruma desteği ekleyin.
=======
NU8 Mainnet üzerinde etkin olduğundan dal kimliği ve etkinleştirme yüksekliği sabittir. Yeni adreslere alma, bakiyeler, imzalama, Ledger ve Keystone donanım yazılımı, taşıma araçları ve tek kullanımlık anahtarların yeniden kullanılmasına karşı koruma için destek ekleyin.

### Bir düğüm işletiyorsanız

NU8, 3.685.000 numaralı bloktan beri etkindir. NU8 Mainnet desteği olmayan düğüm (node) sürümleri bu blok yüksekliğine ulaşmadan durdu ve ağla bağlantıları kesildi. Bu nedenle, henüz yükseltmediyseniz sürümünüzü yükseltin.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (veya 8.0.0) sürümünü tercih edin. Her ikisi de NU8 ile uyumludur. 3.777.123. bloka (yaklaşık 12 Ocak 2027) kadar desteklenir.
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (veya 1.10.1 / 1.10.0) sürümünü tercih edin. Tümü ana ağda (Mainnet) NU8 desteği sunar. Destek süresi yaklaşık 3.728.739. blokta (Aralık 2026 sonlarında) sona erer.
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) sürümüne yükseltin. v0.6.3 ve önceki sürümler V7 işlemlerini (transactions) ayrıştıramaz ve 3.685.000. blokta eşitlenmeyi durdurur.
>>>>>>> i18n/sync-4defef01-win6-shard1

### Bir düğüm çalıştırıyorsanız

<<<<<<< HEAD
NU8, 3.685.000 numaralı bloktan beri etkin. NU8 Mainnet desteği olmayan düğüm sürümleri bu yükseklikten önce çalışmayı durdurdu ve ağdan koptu; henüz yükseltmediyseniz güncelleyin.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) sürümünü (veya 8.0.0'ı) tercih edin. Her ikisi de NU8'i izler. 3.777.123 numaralı bloğa kadar desteklenir (yaklaşık 12 Ocak 2027).
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) sürümünü (veya 1.10.1 / 1.10.0'ı) tercih edin. Tümü Mainnet NU8 desteğine sahiptir. Destek süresi yaklaşık 3.728.739 numaralı blokta sona erer (Aralık 2026 sonu).
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) sürümüne yükseltin. v0.6.3 ve önceki sürümler V7 işlemlerini ayrıştıramaz ve 3.685.000 numaralı blokta eşitlemeyi durdurur.

### Bir borsa veya madencilik havuzu işletiyorsanız

Blok ödülleri artık Sapling'e ödenemez ve Sapling'e yeni coinleri korumalı hâle getirme işlemi çalışmaz. Ironwood veya şeffaf ödeme adresleri ile yeni adres türü için plan yapın.
=======
Blok (block) ödülleri artık Sapling adresine ödenemez ve yeni coin'lerin Sapling içine korumalı (shielded) olarak aktarılması artık çalışmaz. Ironwood veya şeffaf (transparent) ödeme adreslerini (address) ve yeni adres türünü kullanmayı planlayın.
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## Coin sahibi anketi

Bağımsız bir coin sahibi anketi 5 Aralık'ta başladı ve 8 Aralık 2026'da EST saatiyle 08:00'de sona erdi ([duyurusu](https://x.com/ZakuraZcash/status/2129364079995478024) Zakura tarafından yapıldı). Ankette üç soru soruldu: şeffaf işlemler için hash tabanlı imzalar, bir güvenlik açığı kanıtlanırsa geçici bir Ironwood duraklaması ve Sapling'e yatırma işlemlerinin kapatılması. Yaklaşık 1,63 milyon ZEC katıldı ve her yanıtın “”evet”” oranı %99,5'i aştı ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Anket bağlayıcı değildir. ZODL, üç önlemin de amaçlarını destekledi ancak anketin kendisini onaylamadı; ayrıca Sapling yatırma işlemlerinin taslak NU8 kapsamına zaten alındığını belirtiyor ([ZODL'ın Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952) üzerindeki tutumu). Geliştiriciler yükseltmeyi ZIP'ler aracılığıyla koordine eder. Ironwood duraklaması yalnızca acil durum için sorulan bir anket sorusuydu ve NU8'de böyle bir anahtar yok. Bkz. [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Yaygın yanlış anlamalar

- **“NU8, Zcash'ın tamamını kuantuma dayanıklı hâle getiriyor.”** Şeffaf tarafı kapsıyor ve Sapling havuzunu kapatmaya başlıyor. Tamamen kuantum sonrası korumalı bir havuz daha sonraki bir adımda gelecek.
- **“Eski t-adresim kendiliğinden güvenli hâle gelir.”** Korumadan yalnızca yeni bir kuantum sonrası adrese taşınan coinler yararlanır.
- **“Sapling coinlerim dondurulacak.”** NU8 sonrasında da harcama ve taşıma işlemleri çalışmaya devam eder.
- **“Anket NU8'a karar verdi.”** Anket bağlayıcı değildi. Yükseltmeyi ZIP'ler ve geliştiriciler belirler.
- **“Bonsai, ZIP 248'dir.”** Bonsai, ZIP 274'tür. ZIP 248 işlem biçimidir.
- **“Bloklar yeniden hızlanıyor.”** Blok süresi 25 saniye olarak kalıyor.

<br/>

## Sözlük

<<<<<<< HEAD
| Terim | Sade dille anlamı |
|---|---|
| NU8 | Zcash en yeni ağ yükseltmesi (3.685.000 numaralı blokta Mainnet'te etkinleştirildi); ZIP 280'de tanımlanmıştır |
| Post-quantum | Büyük bir kuantum bilgisayarın saldırılarına direnmek üzere tasarlanmış |
| Bonsai | Şeffaf coinler için hash fonksiyonlarından oluşturulmuş bir imza şeması (ZIP 274) |
| Transparent address | `t` ile başlayan ve Bitcoin adresi gibi çalışan herkese açık adres |
| Sapling | Yalnızca çıkışa açık hâle gelen eski korumalı havuz |
| Ironwood | Özel ZEC'lerin bulunduğu yeni korumalı havuz |
| v7 transaction | ZIP 248 ile gelen yeni işlem biçimi |
| Consensus branch ID | Bir dizi ağ kuralını tanımlayan sayı |
=======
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
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## Kaynaklar

- [ZIP 280: NU8 Ağ Yükseltmesinin Dağıtımı](https://zips.z.cash/zip-0280)
- [ZIP 273: Kuantum Sonrası Şeffaf Protokol](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Kuantum Sonrası Şeffaf İmza Şeması](https://zips.z.cash/zip-0274)
- [ZIP 219: Sapling Zincir Değer Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0219)
- [ZIP 248: Genişletilebilir İşlem Biçimi](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Bağımsız Coin Sahibi Anketi Hakkında ZODL'ın Tutumu](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: X'te coin sahibi anketi duyurusu (5 Aralık 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash sahipleri, neredeyse oybirliğiyle kuantum sonrası yükseltmeleri destekledi (8 Aralık 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash sahipleri üç kuantum güvenliği önlemini destekledi](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash geliştiricileri Bonsai'ı tanıttı (Aralık 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## İlgili sayfalar

- [NU7](/zcash-tech/nu7)
- [Bonsai, Basitçe Açıklanıyor](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum)
- [Kuantum Sonrası Güvenlik](/zcash-tech/post-quantum-security)
- [Korumalı Coin Sahibi Oylaması](/zcash-tech/shielded-coinholder-voting)
- [Zcash Ağ Yükseltmeleri](/start-here/network-upgrades)

_Yazan: [Olly Okeev](https://x.com/OllyOkeev), ZecHub için._
