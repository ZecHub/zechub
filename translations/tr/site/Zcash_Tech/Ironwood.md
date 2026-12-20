<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood, 28 Temmuz 2026 UTC'de Zcash ana ağında 3.428.143 numaralı blokta etkinleşti ve o zamandan beri çalışır durumda.

> **Mevcut yükseltme.** Cüzdan taşıma araçları hâlâ değişiyor, bu nedenle kendi cüzdanınızın yönergelerini izleyin.

Ironwood, aynı adlı yeni bir korumalı havuz sunan ve resmî adı NU6.3 olan bir Zcash [ağ yükseltmesi](../start-here/network-upgrades)dir (network upgrade). Bir [korumalı havuz](../using-zcash/shielded-pools) (shielded pool), miktarları ve sahipleri [sıfır bilgi kriptografisi](../zcash-tech/zk-snarks) (zero-knowledge cryptography) sayesinde gizli tutulan fonlar kümesidir. Ironwood, mevcut Orchard korumalı havuzunda bulunan bir sağlamlık hatasının etkisini sınırlamak ve denetlemek, ayrıca topluluğa ZEC toplam arzının doğru olduğunu denetlemek için daha güçlü bir yöntem sunmak amacıyla vardır. Konsensüs kuralları [ZIP 258](https://zips.z.cash/zip-0258) içinde tanımlanmıştır.

## Genel bakış

| | |
|---|---|
| **Etkinleşme** | Ana ağın 3.428.143 numaralı bloğu, 28 Temmuz 2026 (UTC) |
| **Resmî adı** | NU6.3; [ZIP 258](https://zips.z.cash/zip-0258)'de belirtilmiştir |
| **Yeni havuz** | Ironwood; Orchard ile aynı alıcı yapısına sahiptir, böylece mevcut adresler fonları bu havuza yönlendirebilir |
| **Orchard** | Yalnızca harcamaya açık: Değer havuzdan çıkabilir, ancak havuza yeni değer giremez |
| **Note'lar** | Ironwood note'ları kuantumla kurtarılabilir bir biçim kullanır ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Nedeni** | Orchard devresinde 2026 Mayıs ayının sonlarında bulunan bir sağlamlık hatası (CVE-2026-54496); hata NU6.2'de giderildi |
| **Kötüye kullanım** | Hatadan hiç yararlanıldığına dair kanıt yok ve toplam arz değişmedi |
| **Değer taşıma** | Aşamalı. Orchard havuzundan Ironwood havuzuna geçen tutar herkese açıktır |

## Neden önemli?

Bitcoin gibi şeffaf paralarda herkes, herkese açık defteri okuyarak hiçbir coinin sahte olarak oluşturulmadığını doğrulayabilir. Korumalı paralar tutarları gizlediğinden, bunu yalnızca inceleyerek anlayamazsınız. Bunun yerine, hiç kimsenin gizlice para oluşturamayacağını kriptografinin kendisi garanti etmelidir. Ironwood önemlidir, çünkü Orchard havuzuna yönelik bu garantide bir hata bulunmuştur. Bu yükseltme açığı kapatır ve herkesin ZEC toplam arzının hâlâ dürüst olduğunu doğrulamasını sağlar.

Zcash'te yeni misiniz? Önce [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash) ile [Korumalı Havuzlar](../using-zcash/shielded-pools) içeriklerine göz atın, sonra buraya dönün.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Ironwood neden gerekliydi?

2026 Mayıs ayının sonlarında, bağımsız güvenlik araştırmacısı Taylor Hornby, [Shielded Labs](../zcash-organizations/shielded-labs) için gerçekleştirdiği protokol denetimi sırasında Orchard korumalı havuzunda bir sağlamlık hatası buldu ve bunu sorumlu bir şekilde bildirdi. Orchard, o sırada Zcash'in en yeni korumalı havuzuydu. Kusur, [Halo](../zcash-tech/halo) 2 kanıtlama sistemini kullanan sıfır bilgi devresinin eliptik eğriyle ilgili bir bölümündeydi.

1. Sağlamlık hatası, bir işlemin geçerli olduğunu kanıtlayan matematiğin, işlemin geçerliliğini tam olarak garanti etmemesi demektir.
2. Teoride saldırgan, bu kusuru Orchard havuzunda geçersiz değer oluşturmak ve gerçekten kendisine ait olmayan fonları harcamak için kullanabilirdi; bu durum, normal bir düğümün yakalayabileceği hiçbir iz bırakmazdı.
3. Zcash'in turnikesi, Orchard'den çıkabilecek toplam değeri yine sınırlıyordu. Dolayısıyla toplam arz artırılamazdı; ancak havuzun kendi kriptografisi artık içindeki her gizli coinin gerçek olduğunu garanti etmiyordu.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

Yukarıdaki sayılar basitleştirilmiş bir gösterimdir. Gerçek kusur, devrenin matematiğindeki belirli bir bölümdeydi; içeri girip çıkan coinlerin gerçek sayısıyla ilgili değildi. Buradan çıkarılması gereken tek nokta, sağlamlık hatasının havuzun içinde fark edilmeden değer oluşturulmasına yol açabileceğidir.

Önemle belirtmek gerekir ki hatadan hiç yararlanıldığına, kullanıcı fonlarının etkilendiğine veya ZEC toplam arzının değiştiğine dair hiçbir kanıt yoktur. Hata güvenlik araştırmaları sırasında bulundu ve bilinen herhangi bir zarar ortaya çıkmadan giderildi.

## Müdahale

Zcash topluluğu, düzeltmeleri tek seferde değil, aşamalar hâlinde yayımladı.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. 2 Haziran 2026'da, tam bir düzeltme hazırlanırken Orchard işlemlerini geçici olarak devre dışı bırakan acil bir soft fork uygulandı.
2. 3 Haziran'da NU6.2 hard fork'u, temel sağlamlık açığını kapatarak Orchard devresinin kendisini düzeltti.
3. NU6.3 yükseltmesi, Ironwood, yeni bir korumalı havuz ve herkese açık bir kontrol noktası sunarak değerin eski Orchard havuzundan tam denetim altında çıkmasını sağlar.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Ironwood havuzu ne işe yarar?

NU6.2, tüm yeni işlemler için Orchard devresini güvence altına aldı; ancak eski kurallar altında oluşturulan değer hâlâ Orchard havuzunda duruyor. Ironwood, bu değere yeni bir hedef ve taşınırken denetlenmesini sağlayacak bir yol sunar.

Ironwood havuzu, NU6.3 tarafından 3.428.143 numaralı blokta oluşturulan korumalı değer havuzudur. Düzeltilmiş devre üzerine kuruludur ve kuantumla kurtarılabilir bir note biçimi kullanır. Bu, ileriye dönük uyumluluk için alınmış bir önlemdir: [kuantum bilgisayarlar](../zcash-tech/post-quantum-security) bir gün günümüzdeki eliptik eğri kriptografisini kırarsa, ağın kurtarılan bir note'un sahte değil gerçek bir note ile eşleştiğini doğrulamasını sağlar. Harcamaları kuantum sonrası güvenli hâle getirmez ve kurtarma süreci henüz tanımlanmamıştır. Bu biçim [ZIP 2005](https://zips.z.cash/zip-2005)'de tanımlanmıştır.

1. Etkinleştikten sonra eski Orchard havuzu yalnızca harcamaya açık hâle gelir; bu havuza yeni değer giremez.
2. Yeni korumalı değer bunun yerine Ironwood havuzuna akar.
3. Ironwood içinde, korumalı ZEC göndereni, alıcıyı ve tutarı gizleyerek gizliliği korur. Orchard havuzundan Ironwood havuzuna ZEC taşınırken aktarılan tutar görünür.

## Turnike

Ironwood'in temel fikri, eski Orchard havuzundan Ironwood havuzuna taşınırken her coinin geçmesi gereken bir muhasebe kontrol noktası olan turnikedir.

> Turnike, gizli para için bir banka kasasının cam kapısının yaptığı işi görür. İçeriyi hâlâ göremezsiniz, ancak içeri ne kadar girdiğini ve dışarı ne kadar çıktığını tam olarak sayabilirsiniz.

1. Orchard'den çıkan fonlar, Ironwood havuzuna girmeden önce herkese açık bir doğrulama noktasında sayılır.
2. Böylece herkes ZEC'in ne kadarının taşındığını denetleyebilir ve gerçek dolaşımdaki arza duyulan güven güçlenir.
3. Daha önceki hata yoluyla sahte ZEC oluşturulmuş olsaydı, bu taşıma muhasebesinde ortaya çıkardı.

Turnikeler Zcash için yeni değildir. Ağ, havuzlar arasında taşınan değerin denetlenebilir kalması ve hiçbir havuzun meşru biçimde aldığı miktardan fazlasını serbest bırakamaması için bunları daha önce Sprout, Sapling ve Orchard havuzlarının sınırlarında kullanmıştır.

Konsensüs kuralları ayrıca Orchard havuzunun değer bakiyesinin hiçbir zaman negatif olamayacağını şart koşar; bu da havuza yeni değer girmesini önler.

## Kullanıcıların yapması gerekenler

Cüzdanlar ve düğüm yazılımları bu işlemlerin çoğunu otomatik olarak yönetir, ancak pratikte yapılması gereken basittir: Zaman içinde, korumalı varlıklarınızı eski Orchard havuzundan turnike aracılığıyla Ironwood havuzuna taşıyın. Her taşıma, tutarını blokzincirde gösterir. Cake Wallet gibi bazı cüzdanlar bakiyeyi yuvarlak tutarlara böler ve hareketleri zaman içine yayarak aralarında bağlantı kurulmasını zorlaştırır. Cüzdan sağlayıcınızın yönergelerini izleyin ve yazılımınızı desteklenen bir sürümde tutun.

## Terimler sözlüğü

| Terim | Basit anlamı |
|---|---|
| Korumalı havuz | Tutarları ve sahipleri sıfır bilgi kriptografisiyle gizlenen fonların bütünü |
| Sağlamlık hatası | Geçersiz bir işlemin kanıt denetiminden geçerliymiş gibi geçmesine yol açan kusur |
| Turnike | Arzın denetlenebilir kalması için havuzlar arasında taşınan değeri sayan herkese açık kontrol noktası |
| Yalnızca harcamaya açık | İçinden harcama yapabileceğiniz, ancak içine yeni değer ekleyemeyeceğiniz havuz |
| Ağ yükseltmesi (NU) | Zcash'in belirli bir blok yüksekliğinde etkinleştirilen konsensüs kurallarında eşgüdümlü değişiklik |
| Kuantumla kurtarılabilir note | Kuantum bilgisayarlar günümüzün kriptografisini kırarsa ağın daha sonra kurtarılan note'ları gerçek olanlarla karşılaştırıp doğrulamasını sağlayan note biçimi. Kurtarma süreci henüz tanımlanmamıştır |

## Sık sorulan sorular

<FaqItem q="ZEC ürünüm etkilendi mi?">

Hayır. Hatadan yararlanıldığına dair hiçbir kanıt yoktur, kullanıcı fonları etkilenmemiştir ve toplam arz değişmemiştir.

</FaqItem>

<FaqItem q="Bir şey yapmam gerekiyor mu?">

Cüzdanınızı ve düğüm yazılımınızı desteklenen bir sürümde tutun. Orchard fonlarını harcamak onları Ironwood havuzuna taşır ve geçen tutar herkese açık olur. Bazı cüzdanlar, bakiyenizle aralarında bağlantı kurulmasını zorlaştırmak için zaman içine yayılmış standart tutarlarda taşıma seçeneği sunar. Cüzdan sağlayıcınızın yönergelerini izleyin.

</FaqItem>

<FaqItem q="ZEC varlıklarımı Orchard havuzunda bırakabilir miyim?">

Orchard havuzundaki fonlar sizin olmaya devam eder ve harcama yaparak havuzdan çıkabilir, ancak havuza yeni değer giremez. Bu sayfa için incelenen kaynaklarda bir taşıma son tarihi belirtilmiyor; bu nedenle cüzdanınızın yönergelerini kontrol edin.

</FaqItem>

<FaqItem q="Zcash hâlâ gizli mi?">

Evet. Ironwood havuzundaki ödemeler göndereni, alıcıyı ve tutarı gizler; Orchard ödemeleri de böyle yapıyordu. Örneğin Orchard havuzundan Ironwood havuzuna taşınan tutar herkese açıktır. Bu yükseltme arzın bütünlüğüyle ilgilidir.

</FaqItem>

<FaqItem q="Hatadan hiç yararlanıldı mı?">

Buna dair hiçbir kanıt yoktur. Hata güvenlik araştırmaları sırasında bulundu, sorumlu bir şekilde bildirildi ve bilinen herhangi bir zarar ortaya çıkmadan giderildi.

</FaqItem>

<FaqItem q="Eski Orchard havuzuna ne olacak?">

Yalnızca harcamaya açık hâle gelir. Havuzun içine yeni değer giremez ve mevcut değer turnike aracılığıyla Ironwood havuzuna taşınır; taşıma herkese açık olarak denetlenir.

</FaqItem>

## Bilginizi sınayın

**Korumalı havuzların içindeki ZEC gizliyse, Orchard hatasının toplam arzı gizlice artırmadığını herkes nasıl doğrulayabilir?**

Turnike aracılığıyla. Eski Orchard havuzundan çıkan her coin, Ironwood havuzuna girerken herkese açık bir kontrol noktasında sayılır. Meşru biçimde girmiş olandan daha fazla değer çıkmaya çalışsaydı muhasebe tutmazdı; böylece hatanın oluşturabileceği sahte değer bu kapıda ortaya çıkardı.

## Kaynaklar

- [ZIP 258: NU6.3 Ağ Yükseltmesinin Dağıtımı](https://zips.z.cash/zip-0258)
- [ZIP 257: Orchard Geçici Açık Azaltma Önleminin ve NU6.2 Ağ Yükseltmesinin Dağıtımı](https://zips.z.cash/zip-0257)
- [ZIP 2005: Ironwood Kuantumla Kurtarılabilirlik](https://zips.z.cash/zip-2005)
- [Ironwood belgeleri](https://zcash.github.io/ironwood/)
- [ZIP 229: Sürüm 6 İşlem Biçimi](https://zips.z.cash/zip-0229)
- [Ironwood: Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/) için Yeni Bir Korumalı Havuz

## Ayrıca bakınız

- [Zcash Ağ Yükseltmeleri](../start-here/network-upgrades)
- [Korumalı Havuzlar](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Kuantum Sonrası Güvenlik](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [ZEC nedir ve Zcash](../start-here/what-is-zec-and-zcash)

---

Seri: [Ağ Yükseltmeleri dizini](../start-here/network-upgrades) · Önceki: [NU6.2](../zcash-tech/nu6-2) · Sonraki: [NU7](../zcash-tech/nu7)
