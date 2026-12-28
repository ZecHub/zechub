<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Kuantum Güvenli Özel ZEC Yolculuğu, Basitçe Açıklandı

*Yeni kilitlerden yeni bir eve*

> **20 Aralık itibarıyla:** NU8, 17 Aralık 2026'da Mainnet'te devreye alındı (blok 3.685.000). Ironwood, Temmuz 2026'dan beri devrede. Tachyon hâlâ bir öneri. Kuantum sonrası çözüm üzerindeki çalışmalar sürüyor.

## Özet

- Kuantum bilgisayarlar bir gün dijital varlıklarımızı koruyan kriptografiyi kırabilir. Zcash şimdiden bu konuyu ele alıyor.
- **Tamamlandı:** NU8, şeffaf ZEC işlemleri için **Bonsai** (kuantuma dayanıklı bir imza şeması) sundu. Sapling artık yalnızca çıkışa açık. Ironwood (yeni özel havuz), kuantum saldırısı durumunda fonların kurtarılmasını sağlıyor.
- **Sırada:** korumalı ödemelere kuantum sonrası gizlilik eklemek ve kuantum sonrası yeni bir korumalı havuz başlatmak var. ZODL yol haritası bu iki adımı da kapsıyor ve [ZIP 219](https://zips.z.cash/zip-0219) yeni havuzu anlatıyor.
- **Tachyon**, Zcash ölçeklendirmesini iyileştirmeye ve tam kuantum sonrası gizlilik sağlamaya odaklanıyor.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Kimler için

Bu rehber, ZEC sahipleri olup Ironwood, Tachyon, Bonsai ve kuantum sonrası güncellemeleri duymuş, ancak bunların nasıl bir araya geldiğinden tam emin olmayanlar içindir.

<br/>

## Sorun tek bir görselde

Şöyle düşünün: Coin'leriniz, kilitli bir evdeki değerli eşyalar olsun (eliptik eğri kriptografisi). Yeterince güçlü bir kuantum bilgisayarı bu kilitleri kırabilir; bu yüzden yükseltme yapmamız gerekiyor.

Başlıca sorunlar hırsızlık, sahtecilik ve özel ödemelerin açığa çıkmasıdır. Bunların her biri ayrı ayrı ele alınır ve bir dizi güncelleme gerektirir.

<br/>

## Bugünkü durum

### Şeffaf ZEC: Bonsai (devrede)

NU8 yeni bir şeffaf adres türü sundu. Bu adreslere gönderilen coin'ler **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)) adlı karma tabanlı imza şemasıyla korunur. Bonsai kullanımı isteğe bağlıdır. Eski adresler çalışmaya devam eder; coin'lerinizi Bonsai bir adrese taşırsanız ve cüzdanınız bunu destekliyorsa ek korumadan yararlanırsınız. Daha fazla bilgi için [Zcash Foundation duyurusuna](https://forum.zcashcommunity.com/t/60258) bakın.

### Sapling: yalnızca çıkışa açık (devrede)

NU8 sonrasında Sapling havuzuna yeni coin ekleyemezsiniz; ancak mevcut Sapling coin'lerini harcamaya ve çekmeye devam edebilirsiniz ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: kurtarılabilir havuz (devrede)

Ironwood, Zcash'ün 4. korumalı havuzudur ve bir kurtarma protokolü aracılığıyla kuantum saldırısı durumunda fonların kurtarılmasını sağlar ([ZIP 2005](https://zips.z.cash/zip-2005)). Esasen güvenli bir yedektir.

ZIP 2005'ten iki not:
- Ironwood tek başına protokolü kuantuma karşı güvenli hâle getirmez. Yalnızca bu yönde atılan adımlardan biridir.
- Spesifikasyonlar hâlâ oldukça genel ve tasarım kararlarının birçoğu henüz kesinleşmedi.

Bu yöntemle Sprout, Sapling veya Orchard içindeki fonlarınızı geri alamazsınız. Plan, bunları Ironwood içine taşımaktır.

<br/>

## Sırada ne var

### Üç aşama

ZODL, geçişi bir dizi ağ yükseltmesi olarak açıklıyor ([Zcash'ün Kuantum Sonrası Güvenliğe Geçişi](https://forum.zcashcommunity.com/t/59915)):

1. **Güçlendirme.** Şeffaf işlemlere kuantum sonrası imzalar eklemek, eski korumalı havuzları kullanımdan kaldırmak ve sonraki yükseltmelere hazırlanmak. NU8 bunun bir parçası ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Gizlilik.** Yeni korumalı işlemler için kuantum sonrası şifreleme.
3. **Kuantum sonrası korumalı protokol.** Güvenlik ve gizliliği temel alan yeni bir korumalı havuzun devreye alınması. [ZIP 219](https://zips.z.cash/zip-0219), bu yöndeki adımlar olarak Ironwood'ten ve ardından Tachyon'ten söz ediyor.

Ayrıntılar ve takvim henüz belirlenmediği için bu aşamada tarih verilemiyor.

### Tachyon'ün yeri

Tachyon (Sean Bowe ekibi), Zcash ölçeklendirmesini iyileştirmeye odaklanıyor. İşlem boyutlarını 100 kat azaltarak ve doğrulayıcıların giderek büyüyen durum verileriyle uğraşmasını önleyerek bunu sağlıyor. Tam kuantum sonrası gizlilik de bir başka yararı ([Project Tachyon](https://tachyon.z.cash/)). Ayrıca cüzdanların blokzincirle eşitlenmesi için yeni bir yöntem sunuyor (görünmez eşitleme; [Sean Bowe gönderisine](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) bakın). Ölçeklendirme yönüyle ilgili daha fazla bilgi [Project Tachyon sayfasında](/zcash-tech/project-tachyon) bulunuyor.

<br/>

## Yapmanız gerekenler

1. Sapling havuzunda coin'leriniz varsa, cüzdan taşıma aracını kullanarak bunları Ironwood'e taşıyın. Bunu zaman içinde küçük parçalar hâlinde yapmanız en iyisidir; hepsini bir kerede taşımak daha fazla bilginin açığa çıkmasına neden olabilir.
2. Şeffaf coin'ler için gereken özellikler cüzdanınızda desteklenene kadar bekleyin. Herhangi bir değişiklik yapmadan önce cüzdanınızın uyumlu olduğunu mutlaka kontrol edin.

<br/>

## Sık yapılan hatalar

- **“NU8 tüm özel ZEC işlemlerini kuantuma karşı güvenli hâle getirdi.”** NU8 yalnızca şeffaf kısmı kapsıyor. Korumalı kısım daha sonra ele alınacak.
- **“Ironwood ile Tachyon aynı şey.”** Ironwood Temmuz 2026'dan beri çalışıyor. Tachyon ise ölçeklendirmeyle ilgili ayrı bir öneri.
- **“Kurtarılabilir olması, kuantuma karşı güvenli olduğu anlamına gelir.”** Bu yalnızca fonlarınızı kurtarabileceğiniz anlamına gelir. ZIP 2005, Ironwood'ın tek başına yeterli olmadığını açıkça belirtiyor.
- **“Her şeyi hemen taşımam gerekiyor.”** Acele etmeniz veya tüm fonlarınızı bir kerede taşımanız gerekmiyor. Eski coin'lerinizi harcamaya devam edebilir ve cüzdan araçlarınızı kullanarak istediğiniz zaman taşıyabilirsiniz.

<br/>

## Terimler sözlüğü

| Terim | Sade dille anlamı |
|---|---|
| Post-quantum | Kuantum bilgisayarlarına karşı bile güvenli kalacak şekilde tasarlanmış |
| Bonsai | Yeni şeffaf adresleri koruyan karma tabanlı bir imza (ZIP 274) |
| Ironwood | Kuantum saldırısından sonra note'ları kurtarılabilen en yeni korumalı havuz (ZIP 2005) |
| Sapling | Artık yalnızca çıkışa açık olan eski bir korumalı havuz |
| Tachyon | Kuantum sonrası gizliliği ek bir fayda olarak sunan, Zcash için önerilen ölçeklendirme tasarımı |
| Oblivious synchronization | Tachyon tarafından kullanılan, cüzdanların Zincir ile eşitlenmesi için yeni bir yöntem |
| Recovery protocol | Kuantum saldırısından sonra Ironwood içindeki note'ları kurtarmaya yönelik gelecekteki bir protokol |

<br/>

## Kaynaklar

- [ZIP 2005: Ironwood Kuantum Kurtarılabilirliği](https://zips.z.cash/zip-2005)
- [ZIP 219: Sapling Zincir Değeri Havuzuna Yeni Değer Eklenmesinin Devre Dışı Bırakılması](https://zips.z.cash/zip-0219)
- [ZIP 280: NU8 Ağ Yükseltmesinin Devreye Alınması](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, Kuantum Sonrası Şeffaf İmza Şeması](https://zips.z.cash/zip-0274)
- [Zcash Topluluk Forumu: Zcash'ün Kuantum Sonrası Güvenliğe Geçişi (ZODL, 4 Aralık 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Topluluk Forumu: NU8 devrede (Zcash Foundation, 17 Aralık 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Topluluk Forumu: Ironwood ve Ötesindeki Mühendislik (17 Aralık 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, Görünmez Eşitlemeyle Zcash Ölçeklendirmesi (2 Nisan 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## İlgili sayfalar

- [NU8, Basitçe Açıklandı](/zcash-tech/nu8)
- [Bonsai, Basitçe Açıklandı](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Zcash Kuantum Sonrası mı?](/zcash-tech/is-zcash-post-quantum)
- [Kuantum Sonrası Güvenlik](/zcash-tech/post-quantum-security)

_[Olly Okeev](https://x.com/OllyOkeev) tarafından ZecHub için yazıldı._
