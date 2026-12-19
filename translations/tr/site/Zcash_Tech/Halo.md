<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo, bir hesaplamanın arkasındaki verileri açığa çıkarmadan ve sistemi kurmak için gizli bir törene gerek duymadan hesaplamanın doğru yapıldığını kanıtlamanın bir yoludur. Sean Bowe bunu Electric Coin Company’te keşfetti ve üretimde kullanılan uygulaması olan Halo 2, Zcash’nin Orchard korumalı havuzunun kanıt sistemidir.

## Özetle

- Halo, güvene dayalı kurulum gerektirmeyen ve özyinelemeyi (recursion) destekleyen bir sıfır bilgi kanıtı (zero-knowledge proof) sistemidir (zk-SNARK).
- Sean Bowe bunu keşfetti ([Halo makalesi](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 ise Rust uygulamasıdır.
- Zcash, 31 Mayıs 2022’de NU5 ile etkinleştirilen Orchard havuzunda Halo 2’yi kullanır (Ironwood, NU6.3 sürümünden beri yalnızca harcama için kullanılabilir).
- [MIT ve Apache 2.0](https://github.com/zcash/halo2#readme) kapsamında açık kaynaklıdır.

## 2026’da neler yaşandı

Halo 2, 2026’da ilk ciddi güvenlik olayını yaşadı. 29 Mayıs’ta araştırmacılar, Orchard devresinde bir sağlamlık hatası buldu: değişken tabanlı skaler çarpımı gerçekleştiren bileşende bir kısıtlama eksikti (CVE-2026-54496). Teorik olarak bu hata, kötü niyetli bir kanıtlayıcının geçerli görünen bir kanıtı sahtesini oluşturmasına olanak tanıyordu; bu da Orchard havuzunda değer yaratılmasına veya çalınmasına yol açabilirdi. Hata, NU5’ın 2022’de etkinleştirilmesinden beri mevcuttu. Hatanın istismar edildiğine dair hiçbir kanıt yok.

- **2 Haziran:** Acil bir yumuşak çatallanma, Orchard işlemlerini duraklattı.
- **3 Haziran:** [NU6.2](/zcash-tech/nu6-2) devreyi düzeltti (`halo2_gadgets` 0.5.0 ve `orchard` 0.14.0) ve Orchard’ı yeniden etkinleştirdi.
- **28 Temmuz:** [Ironwood (NU6.3)](/zcash-tech/ironwood) yeni bir havuz ekledi ve Orchard yalnızca harcama için kullanılabilir hâle geldi.

Yayımlanan güvenlik duyurusu, bir devre bileşenindeki kısıtlamanın eksik olduğunu açıklıyor. Ayrıca turnikenin, bir havuzdan çıkabilecek değer miktarını sınırlayarak zararı sınırladığına da dikkat çekiyor. Temmuz 2026’da zkSecurity, Tachyon Foundation tarafından yaptırılan, düzeltilmiş kodun [denetimini](https://reports.zksecurity.xyz/reports/zcash-orchard/) yayımladı (orchard 0.14.0 ve halo2_gadgets 0.5.0). Raporda, bulgularının kullanıma alınmış Orchard protokolünün güvenliğini etkilemediği belirtiliyor.

## Halo neden önemli?

### Güvene dayalı kurulum yok

Önceki Zcash havuzları, genel parametreleri oluşturmak için tek seferlik bir tören gerektiren kanıt sistemleri kullanıyordu (Sprout için BCTV14, Sapling için Groth16). Bu parametrelerin ardındaki sır, yani “zehirli atık”, saklanmış olsaydı birileri sahte kanıtlar oluşturabilirdi. Törenler dikkatle yürütüldü, ancak yine de sırrın yok edildiğine herkesin güvenmesi gerekiyordu.

Halo bu adımı ortadan kaldırıyor. Tören de sır da yok; dolayısıyla yok edilmesi gereken bir şey olmadığı gibi bir sonraki yükseltmede tekrarlanma riski de yok.

### Özyineleme

Özyinelemeli kanıt birleştirme, bir kanıtın başka kanıtları doğrulayabilmesini sağlar. Böylece doğrulanmış büyük miktarda işlem, kontrol edilmesi hızlı olan tek bir küçük kanıta indirgenir. Halo’ten önce bu, güvene dayalı bir kurulum veya çok fazla hesaplama gerektiriyordu.

Halo’ın temel tekniği **iç içe amortizasyondur**: Eliptik eğri döngüleri boyunca zor problemlerin birden çok örneğini tekrar tekrar birleştirerek kanıtların kendi kendileri hakkında verimli biçimde akıl yürütebilmesini sağlar.

Bunu şöyle düşünebilirsiniz: Her yeni mühür, altındaki mühür yığınını onaylar; bu nedenle tüm yığına güvenmek için sonuncusunu kontrol etmek yeterlidir.

## Halo 2 nasıl çalışır?

Halo 2, Halo fikrini üç bileşenden oluşan pratik bir Rust kitaplığına dönüştürür:

1. **Bir polinom kriptografik taahhüt şeması** (iç çarpım argümanı). Kanıtlayıcının kısa bir değerle bir polinoma taahhüt etmesini ve daha sonra doğrulayıcının seçtiği noktalarda polinomun hangi değeri aldığını kanıtlamasını sağlar.
2. **PLONK tarzı bir kanıt sistemi.** Tasarımcılara, bir uygulamanın ihtiyaçlarına yönelik verimli uygulamalar oluşturmak için geniş bir esneklik sunar.
3. **Bir biriktirme şeması.** Her yeni kanıt, biriktirici adı verilen bir nesneye eklenir ve her ekleme önceki durumu hesaba katar. Ardından mevcut biriktiriciyi kontrol etmek, tümevarım yoluyla daha önceki tüm kanıtları da kontrol eder.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Halo nerelerde kullanılıyor?

**Zcash.** Orchard korumalı havuzu Halo 2’yi kullanıyor. Halo’ın özyinelemesini pratik hâle getirdiği, kanıt taşıyan veri (proof-carrying data) tekniğini temel alan [Project Tachyon](/zcash-tech/project-tachyon), doğrulamayı ölçeklendirmek için geliştiriliyor.

**Diğer projeler.** Halo 2, MIT ve Apache 2.0 kapsamında açık kaynaklıdır; dolayısıyla herkes bu teknolojiyi temel alarak geliştirme yapabilir. Electric Coin Company, 2021’de Protocol Labs, Filecoin Foundation ve Ethereum Foundation ile Halo araştırma ve geliştirmesini incelemek üzere bir anlaşma yaptığını duyurdu ([duyuru](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Bu sayfada bugün bu teknolojiyi kullanan projeler listelenmiyor.

## Yaygın yanılgılar

| Yaygın inanış | Gerçekte olan |
| --- | --- |
| “Halo, Zcash’ın beklediği gelecekteki bir yükseltmedir.” | Orchard, 2022’de NU5’den beri Halo 2 üzerinde çalışıyor. |
| “2026’daki Orchard hatası, doğrudan Halo’ın kendisindeki bir kusurdu.” | Güvenlik duyurusu, Orchard devresindeki bir bileşende eksik olan kısıtlamayı açıklıyor. Hata NU6.2’de düzeltildi ve istismar edildiğine dair hiçbir kanıt yok. |
| “Halo 2 ile Halo makalesi aynı şeydir.” | Makale, iç içe amortizasyonu açıklıyor. Halo 2, bir biriktirme şeması ve PLONK tarzı aritmetik içeren Rust uygulamasıdır. |

## İlgili sayfalar

- [zk-SNARKs](/zcash-tech/zk-snarks): Halo’ın parçası olduğu genel teknoloji
- [NU6.2](/zcash-tech/nu6-2) ve [Ironwood](/zcash-tech/ironwood): Orchard hatasının ardından gelen düzeltme ve yeni havuz
- [Turnike](/zcash-tech/the-turnstile): denetim kapsamında değerlerin havuzlar arasında nasıl hareket ettiği
- [Project Tachyon](/zcash-tech/project-tachyon): kanıt taşıyan veriyi temel alan ölçeklendirme çalışmaları
- [Zcash Korumalı Varlıklar](/zcash-tech/zcash-shielded-assets): Orchard’ın bir uzantısı

## Daha fazlasını öğrenin

- [Teknik açıklama: Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/) hakkındaki Halo
- [Sean Bowe’ın Dystopia Labs’teki açıklaması](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [ZKP ve Halo 2’ye giriş, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Daira ve str4d ile Halo 2, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)’a genel bakış

**Belgeler**

- [Halo 2 kitabı](https://zcash.github.io/halo2/)
- [Halo 2, GitHub](https://github.com/zcash/halo2)’te
- [Halo 2 kaynakları](https://github.com/mhchia/awesome-halo2)
- [orchard 0.14.0 sürüm notlarındaki GHSA-2x4w-pxqw-58v9 güvenlik duyurusu](https://github.com/zcash/orchard/releases/tag/0.14.0)
- [Zcash denetimi: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, Temmuz 2026
